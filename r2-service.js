/**
 * Padles Cloudflare R2 Media Storage Service (Online-Only Production)
 *
 * Handles uploading binary media (photos, videos, audio reflections, drawings, files)
 * directly to Cloudflare R2 with multi-user isolation and Supabase Auth integration.
 */

class PadlesR2Service {
  constructor() {
    this.uploadEndpoint = null; // Cloudflare Worker endpoint
    this.publicCdnBase = null;   // Custom domain or R2 dev CDN URL
    this.isConfigured = false;
    this.initFromEnv();
  }

  initFromEnv() {
    const config = window.PADLES_R2_CONFIG || {};
    const savedEndpoint = (localStorage.getItem('padles_r2_upload_endpoint') || config.uploadEndpoint || '').trim();
    const savedCdn = (localStorage.getItem('padles_r2_public_cdn') || config.publicCdnBase || '').trim();

    if (savedEndpoint) {
      this.uploadEndpoint = savedEndpoint;
      this.publicCdnBase = savedCdn || '';
      this.isConfigured = true;
      console.log('[PadlesR2] Configured with endpoint:', this.uploadEndpoint);
    } else {
      console.warn('[PadlesR2] R2 upload endpoint is not configured. Media uploads will require R2 configuration.');
    }
  }

  configure(uploadEndpoint, publicCdnBase) {
    this.uploadEndpoint = uploadEndpoint;
    this.publicCdnBase = publicCdnBase;
    this.isConfigured = Boolean(uploadEndpoint);
    if (uploadEndpoint) {
      localStorage.setItem('padles_r2_upload_endpoint', uploadEndpoint);
      if (publicCdnBase) localStorage.setItem('padles_r2_public_cdn', publicCdnBase);
    } else {
      localStorage.removeItem('padles_r2_upload_endpoint');
      localStorage.removeItem('padles_r2_public_cdn');
    }
  }

  /**
   * Upload binary Blob (photo, video, audio recording, canvas sketch, file)
   * Options:
   *  - type: 'image' | 'video' | 'audio' | 'drawing' | 'file'
   *  - filename: string
   *  - boardId: string
   *  - userId: string
   *  - authToken: string (Supabase JWT access_token)
   *  - category: 'board' | 'avatar' | 'draft'
   * Returns metadata object: { url, thumbnailUrl, storageId, key, size, mimeType, isCloudR2 }
   */
  async uploadMedia(blob, options = {}) {
    const {
      type = 'image',
      filename = `${type}_${Date.now()}`,
      boardId = 'board-default-physics',
      userId = null,
      authToken = null,
      category = 'board'
    } = options;

    if (!this.isConfigured || !this.uploadEndpoint) {
      throw new Error('Cloudflare R2 storage is not configured.');
    }

    if (!authToken) {
      throw new Error('You must be signed in to upload media.');
    }

    const mimeType = blob.type || 'application/octet-stream';

    console.log(`[PadlesR2] Requesting upload URL for ${filename} (${mimeType}) [User: ${userId || 'authenticated'}]...`);

    const presignRes = await fetch(this.uploadEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({
        fileName: filename,
        contentType: mimeType,
        fileSize: blob.size,
        boardId,
        category
      })
    });

    if (!presignRes.ok) {
      const errData = await presignRes.json().catch(() => ({}));
      throw new Error(errData.error || `Upload presign failed (${presignRes.status}).`);
    }

    const { presignedUrl, publicUrl, key } = await presignRes.json();
    console.log('[PadlesR2] Streaming binary directly to Cloudflare R2 bucket at key:', key);

    const uploadRes = await fetch(presignedUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': mimeType,
        'Authorization': `Bearer ${authToken}`
      },
      body: blob
    });

    if (!uploadRes.ok) {
      const errData = await uploadRes.json().catch(() => ({}));
      throw new Error(errData.error || `Upload failed (${uploadRes.status}).`);
    }

    const finalPublicUrl = (this.publicCdnBase && key)
      ? `${this.publicCdnBase.replace(/\/+$/, '')}/${key}`
      : publicUrl;

    console.log('[PadlesR2] Upload complete! Public CDN URL:', finalPublicUrl);

    return {
      url: finalPublicUrl,
      thumbnailUrl: (type === 'image' || type === 'drawing') ? finalPublicUrl : '',
      storageId: key || null,
      key: key || null,
      size: blob.size,
      mimeType,
      isCloudR2: true
    };
  }

  /**
   * Delete media object from Cloudflare R2
   * Accepts either an object key ('boards/.../file.png') or full URL
   */
  async deleteMedia(keyOrUrl, options = {}) {
    if (!this.isConfigured || !this.uploadEndpoint || !keyOrUrl) return false;

    let key = keyOrUrl;
    if (keyOrUrl.startsWith('http://') || keyOrUrl.startsWith('https://')) {
      try {
        const u = new URL(keyOrUrl);
        // Strip out domain and /upload/ prefix
        key = decodeURIComponent(u.pathname.replace(/^\/upload\//, '').replace(/^\/+/, ''));
      } catch (_) {
        return false;
      }
    }

    if (!key) return false;

    const endpointBase = this.uploadEndpoint.replace(/\/+$/, '');
    const deleteUrl = `${endpointBase}/upload/${encodeURIComponent(key)}`;
    const headers = {};
    if (options.authToken) {
      headers['Authorization'] = `Bearer ${options.authToken}`;
    }

    try {
      console.log('[PadlesR2] Deleting object from R2 bucket:', key);
      const res = await fetch(deleteUrl, { method: 'DELETE', headers });
      if (res.ok) {
        console.log('[PadlesR2] Object deleted successfully:', key);
        return true;
      }
    } catch (err) {
      console.warn('[PadlesR2] Delete request error:', err);
    }
    return false;
  }
}

// Global instance
window.padlesR2 = new PadlesR2Service();
