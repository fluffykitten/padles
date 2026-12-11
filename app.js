/**
 * Padles � Shelf / Section Board Application
 * Features Padlet-authentic Dark Post Composer, multi-tool attachments bar,
 * color & section selectors, and real-time live search integration.
 */

import { escapeHtml, sanitizeUrl } from './src/core/sanitize.js';
import { PALETTES, TOOL_GROUPS, ALL_TOOLS } from './src/core/tools-config.js';
import { formatTimeAgo } from './src/core/time.js';
import { classifyMedia, formatFileSize, triggerDownload } from './src/core/media-utils.js';
import {
  MICRO_COMPONENT_META,
  CALLOUT_VARIANTS,
  getDefaultMicroComponentData,
  normalizeMicroComponentData,
  getMicroComponentSummaryTitle,
  computeCountdownParts,
  renderMicroComponentInnerHtml
} from './src/core/micro-components.js';

export class PadlesShelfApp {
  constructor() {
    this.currentBoardId = 'board-default-physics';
    this.sectionsTrack = document.getElementById('sectionsTrack');
    this.postModal = document.getElementById('composerCardWrapper');
    this.composerCardWrapper = this.postModal;
    this.editPostModalOverlay = document.getElementById('editPostModalOverlay');
    this.composerCard = document.getElementById('composerCard');
    this.titleInput = document.getElementById('composerTitleInput');
    this.bodyInput = document.getElementById('composerBodyInput');
    this.publishBtn = document.getElementById('publishBtn');
    this.colorPickerPill = document.getElementById('colorPickerPill');
    this.sectionSelectorPill = document.getElementById('sectionSelectorPill');
    this.currentColorDot = document.getElementById('currentColorDot');
    this.currentColorLabel = document.getElementById('currentColorLabel');
    this.currentSectionLabel = document.getElementById('currentSectionLabel');
    this.colorPaletteDropdown = document.getElementById('colorSelectPopover');
    this.activeAttachmentPreview = document.getElementById('activeAttachmentPreview');
    this.previewTypeBadge = document.getElementById('previewTypeBadge');
    this.previewTitleText = document.getElementById('previewTitleText');
    this.removeAttachmentBtn = document.getElementById('removeAttachmentBtn');

    // Color Popover (Picture 2)
    this.colorSelectPopover = document.getElementById('colorSelectPopover');
    this.colorOptionsList = document.getElementById('colorOptionsList');

    // Section Popover (Picture 3)
    this.sectionSelectPopover = document.getElementById('sectionSelectPopover');
    this.sectionOptionsList = document.getElementById('sectionOptionsList');
    this.popoverNewSectionBtn = document.getElementById('popoverNewSectionBtn');

    // Post Fields Modal (Picture 4)
    this.postFieldsModal = document.getElementById('postFieldsModal');
    this.composerFieldsBtn = document.getElementById('composerFieldsBtn');
    this.closePostFieldsBtn = document.getElementById('closePostFieldsBtn');
    this.addCustomFieldBtn = document.getElementById('addCustomFieldBtn');

    // Multiple Drafts Dock Elements
    this.dockableModalsContainer = document.getElementById('dockableModalsContainer');
    this.dockedTabsTrack = document.getElementById('dockedTabsTrack');
    this.dockBulkActionWrapper = document.getElementById('dockBulkActionWrapper');
    this.dockBulkActionBtn = document.getElementById('dockBulkActionBtn');
    this.draftsBulkMenu = document.getElementById('draftsBulkMenu');
    this.bulkPublishAllBtn = document.getElementById('bulkPublishAllBtn');
    this.bulkDeleteAllBtn = document.getElementById('bulkDeleteAllBtn');
    this.expandModalBtn = document.getElementById('expandModalBtn');
    this.minimizeModalBtn = document.getElementById('minimizeModalBtn');
    this.schedulePostBtn = document.getElementById('schedulePostBtn');

    // Search Submodal
    this.searchAttachmentModal = document.getElementById('searchAttachmentModal');
    this.mediaQueryInput = document.getElementById('mediaQueryInput');
    this.mediaSearchResults = document.getElementById('mediaSearchResults');

    // Top Header Search
    this.searchOverlay = document.getElementById('searchOverlay');
    this.boardSearchInput = document.getElementById('boardSearchInput');
    this.toastEl = document.getElementById('toast');

    // Supabase Cloud Backend & Presence Elements
    this.backend = window.padlesBackend || null;
    this.cloudSyncBtn = document.getElementById('cloudSyncBtn');
    this.cloudStatusDot = document.getElementById('cloudStatusDot');
    this.cloudStatusText = document.getElementById('cloudStatusText');
    this.collaboratorsStrip = document.getElementById('collaboratorsStrip');
    this.cloudSettingsModal = document.getElementById('cloudSettingsModal');
    this.closeCloudSettingsBtn = document.getElementById('closeCloudSettingsBtn');
    this.cloudConfigForm = document.getElementById('cloudConfigForm');
    this.supabaseUrlInput = document.getElementById('supabaseUrlInput');
    this.supabaseKeyInput = document.getElementById('supabaseKeyInput');
    this.supabaseBoardIdInput = document.getElementById('supabaseBoardIdInput');
    this.toggleKeyVisibilityBtn = document.getElementById('toggleKeyVisibilityBtn');
    this.testConnectionBtn = document.getElementById('testConnectionBtn');
    this.modalStatusDot = document.getElementById('modalStatusDot');
    this.modalStatusLabel = document.getElementById('modalStatusLabel');
    this.disconnectCloudBtn = document.getElementById('disconnectCloudBtn');
    this.pushLocalToCloudBtn = document.getElementById('pushLocalToCloudBtn');
    this.guideAccordionToggle = document.getElementById('guideAccordionToggle');
    this.guideAccordionContent = document.getElementById('guideAccordionContent');
    this.copySchemaPathBtn = document.getElementById('copySchemaPathBtn');

    // Auth & User Profile Elements
    this.topbarLoginBtn = document.getElementById('topbarLoginBtn');
    this.topbarSignupBtn = document.getElementById('topbarSignupBtn');
    this.topbarAvatarImg = document.getElementById('topbarAvatarImg');
    this.guestAvatarAnchor = document.getElementById('guest-id-card-avatar-anchor');
    this.userAccountDropdown = document.getElementById('userAccountDropdown');
    this.accountDropdownAvatar = document.getElementById('accountDropdownAvatar');
    this.accountDropdownName = document.getElementById('accountDropdownName');
    this.accountDropdownEmail = document.getElementById('accountDropdownEmail');
    this.accountMenuProfileBtn = document.getElementById('accountMenuProfileBtn');
    this.accountMenuCloudBtn = document.getElementById('accountMenuCloudBtn');
    this.accountMenuLogoutBtn = document.getElementById('accountMenuLogoutBtn');
    this.authModal = document.getElementById('authModal');
    this.authStandaloneView = document.getElementById('authStandaloneView');

    // Dashboard Shell Elements (Phase 3 1:1 Parity)
    this.dashboardView = document.getElementById('dashboardView');
    this.dashboardSidebar = document.getElementById('dashboardSidebar');
    this.sidebarProfileBtn = document.getElementById('sidebarProfileBtn');
    this.sidebarAvatarImg = document.getElementById('sidebarAvatarImg');
    this.sidebarUserName = document.getElementById('sidebarUserName');
    this.sidebarMakePadletBtn = document.getElementById('sidebarMakePadletBtn');
    this.tabRecentsBtn = document.getElementById('tabRecentsBtn');
    this.tabBookmarksBtn = document.getElementById('tabBookmarksBtn');
    this.tabSharedBtn = document.getElementById('tabSharedBtn');
    this.tabTrashBtn = document.getElementById('tabTrashBtn');
    this.sidebarNavItems = document.querySelectorAll('.sidebar-nav-item');
    this.sidebarNewFolderBtn = document.getElementById('sidebarNewFolderBtn');
    this.sidebarFoldersList = document.getElementById('sidebarFoldersList');
    this.currentFolder = null;
    this.newFolderModal = document.getElementById('newFolderModal');
    this.newFolderInput = document.getElementById('newFolderInput');
    this.cancelNewFolderBtn = document.getElementById('cancelNewFolderBtn');
    this.submitNewFolderBtn = document.getElementById('submitNewFolderBtn');

    this.dashboardSearchBar = document.getElementById('dashboardSearchBar');
    this.dashboardSearchInput = document.getElementById('dashboardSearchInput');
    this.dashboardJoinBtn = document.getElementById('dashboardJoinBtn');
    this.dashboardGalleryBtn = document.getElementById('dashboardGalleryBtn');
    this.dashboardBellBtn = document.getElementById('dashboardBellBtn');
    this.notificationsDropdown = document.getElementById('notificationsDropdown');
    this.markAllReadBtn = document.getElementById('markAllReadBtn');
    this.notificationsList = document.getElementById('notificationsList');
    this.dashboardAvatarBtn = document.getElementById('dashboardAvatarBtn');
    this.dashboardAvatarImg = document.getElementById('dashboardAvatarImg');
    this.dashboardTabTitle = document.getElementById('dashboardTabTitle');
    this.dashboardSortSelect = document.getElementById('dashboardSortSelect');
    this.dashboardBoardsGrid = document.getElementById('dashboardBoardsGrid');
    this.dashboardEmptyState = document.getElementById('dashboardEmptyState');
    this.dashboardEmptyTitle = document.getElementById('dashboardEmptyTitle');
    this.dashboardEmptyDesc = document.getElementById('dashboardEmptyDesc');
    this.dashboardEmptyMakeBtn = document.getElementById('dashboardEmptyMakeBtn');
    this.surfaceTopbar = document.getElementById('surface-topbar');
    this.topbarLogoLink = document.querySelector('.padles-logo-link');
    this.boardTitle = document.getElementById('boardTitle');

    // Landing Page Elements (1:1 Padlet Parity)
    this.landingView = document.getElementById('landingView');
    this.landingLoginBtn = document.getElementById('landingLoginBtn');
    this.landingSignupBtn = document.getElementById('landingSignupBtn');
    this.landingHeroCtaBtn = document.getElementById('landingHeroCtaBtn');
    this.landingDemoBoardBtn = document.getElementById('landingDemoBoardBtn');
    this.landingMakeBoardBtn = document.getElementById('landingMakeBoardBtn');
    this.landingExploreBoardsBtn = document.getElementById('landingExploreBoardsBtn');
    this.landingMakeSandboxBtn = document.getElementById('landingMakeSandboxBtn');
    this.landingExploreSandboxBtn = document.getElementById('landingExploreSandboxBtn');
    this.landingFinalCtaBtn = document.getElementById('landingFinalCtaBtn');
    this.landingLogoLink = document.querySelector('.landing-logo-link');

    // Dashboard Breadcrumbs
    this.breadHomeBtn = document.getElementById('breadHomeBtn');
    this.breadGalleryBtn = document.getElementById('breadGalleryBtn');
    this.breadLearnBtn = document.getElementById('breadLearnBtn');
    this.breadJoinBtn = document.getElementById('breadJoinBtn');
    this.breadArcadeBtn = document.getElementById('breadArcadeBtn');
    this.dashboardTopMakeBtn = document.getElementById('dashboardTopMakeBtn');
    this.boardContainer = document.getElementById('boardContainer');
    this.surfaceHeaderBlock = document.querySelector('.surface-header-block');
    this.floatingPostContainer = document.getElementById('new-post-button-container');

    this.dashboardTab = 'recents';
    this.dashboardSearchQuery = '';
    this.dashboardSort = 'last_viewed';
    this.currentBoardId = 'board-default-physics';

    // Make a Padlet Creation Modal (Phase 5)
    this.makePadletModal = document.getElementById('makePadletModal');
    this.closeMakePadletModalBtn = document.getElementById('closeMakePadletModalBtn');
    this.cancelMakePadletBtn = document.getElementById('cancelMakePadletBtn');
    this.submitMakePadletBtn = document.getElementById('submitMakePadletBtn');
    this.makePadletTitleInput = document.getElementById('makePadletTitleInput');
    this.formatChoiceCards = document.querySelectorAll('.format-choice-card');
    this.wallpaperSwatchBtns = document.querySelectorAll('.wallpaper-swatch-btn');
    this.selectedCreationFormat = 'shelf';
    this.selectedCreationWallpaper = 'aurora';

    // Join a Padles Modal (Exact Padlet Parity: 328px Enter URL)
    this.joinPadletModal = document.getElementById('joinPadletModal');
    this.joinPadletInput = document.getElementById('joinPadletInput');
    this.cancelJoinPadletBtn = document.getElementById('cancelJoinPadletBtn');
    this.submitJoinPadletBtn = document.getElementById('submitJoinPadletBtn');

    // Section Context Menu (Blueprint Section 2.2)
    this.sectionContextMenu = document.getElementById('sectionContextMenu');
    this.boardContextMenu = document.getElementById('boardContextMenu');
    this.activeSectionContextId = null;

    // Schedule Post Modal (Blueprint Section 5.2)
    this.schedulePostModal = document.getElementById('schedulePostModal');
    this.closeScheduleBtn = document.getElementById('closeScheduleBtn');
    this.cancelScheduleBtn = document.getElementById('cancelScheduleBtn');
    this.confirmScheduleBtn = document.getElementById('confirmScheduleBtn');
    this.scheduleDateTimeInput = document.getElementById('scheduleDateTimeInput');
    this.scheduleTimezoneText = document.getElementById('scheduleTimezoneText');

    // All Tools Modal (Padlet-Authentic 4 Color Groups & Search/URL Bar)
    this.allToolsModal = document.getElementById('allToolsModal');
    this.allToolsSearchInput = document.getElementById('allToolsSearchInput');
    this.allToolsUrlSubmitBtn = document.getElementById('allToolsUrlSubmitBtn');
    this.allToolsPasteBtn = document.getElementById('allToolsPasteBtn');
    this.closeAllToolsBtn = document.getElementById('closeAllToolsBtn');
    this.allToolsGroupsContainer = document.getElementById('allToolsGroupsContainer');
    this.allToolsGrid = this.allToolsGroupsContainer;

    // Custom Field Builder (Blueprint Section 6.2)
    this.customFieldBuilderModal = document.getElementById('customFieldBuilderModal');
    this.backCustomFieldBtn = document.getElementById('backCustomFieldBtn');
    this.closeCustomFieldModalBtn = document.getElementById('closeCustomFieldModalBtn');
    this.customFieldNameInput = document.getElementById('customFieldNameInput');
    this.customFieldTypeSelect = document.getElementById('customFieldTypeSelect');
    this.customFieldTypeOptions = document.getElementById('customFieldTypeOptions');
    this.customFieldRequiredToggle = document.getElementById('customFieldRequiredToggle');
    this.cancelCustomFieldBtn = document.getElementById('cancelCustomFieldBtn');
    this.saveCustomFieldBtn = document.getElementById('saveCustomFieldBtn');
    this.customFieldsList = document.getElementById('customFieldsList');
    this.composerCustomFieldsArea = document.getElementById('composerCustomFieldsArea');

    // Draft Discard Undo Toast (Blueprint Section 7.1)
    this.draftUndoToast = document.getElementById('draftUndoToast');
    this.draftUndoBtn = document.getElementById('draftUndoBtn');
    this.lastDiscardedDraft = null;
    this.draftUndoTimeout = null;

    // Card Context Menu (Padles Authentic 14-Item Menu & 6 Swatches)
    this.cardContextMenu = document.getElementById('cardContextMenu');
    this.cardMenuColorRow = document.getElementById('cardMenuColorRow');
    this.pinActionLabel = document.getElementById('pinActionLabel');
    this.activeContextCard = null;

    // Post Detail / Expanded Theater View Modal
    this.cardDetailModal = document.getElementById('cardDetailModal');
    this.closeDetailModalBtn = document.getElementById('closeDetailModalBtn');
    this.detailMediaCanvas = document.getElementById('detailMediaCanvas');
    this.detailSectionTitle = document.getElementById('detailSectionTitle');
    this.detailPostSubject = document.getElementById('detailPostSubject');
    this.detailPostBody = document.getElementById('detailPostBody');
    this.detailCustomFieldsBox = document.getElementById('detailCustomFieldsBox');
    this.detailReactionBtn = document.getElementById('detailReactionBtn');
    this.detailReactionCount = document.getElementById('detailReactionCount');
    this.detailCommentsList = document.getElementById('detailCommentsList');
    this.detailCommentForm = document.getElementById('detailCommentForm');
    this.detailCommentInput = document.getElementById('detailCommentInput');
    this.detailCurrentNum = document.getElementById('detailCurrentNum');
    this.detailTotalNum = document.getElementById('detailTotalNum');
    this.detailNextBtn = document.getElementById('detailNextBtn');
    this.detailPrevBtn = document.getElementById('detailPrevBtn');
    this.activeDetailCardId = null;

    // AV Studio Modal Elements (Unified Camera, Video, Audio, Screen Studio)
    this.avRecorderModal = document.getElementById('avRecorderModal');
    this.avRecorderCloseBtn = document.getElementById('avRecorderCloseBtn');
    this.avModePill = document.getElementById('avModePill');
    this.avVideoPreview = document.getElementById('avVideoPreview');
    this.avAudioWaveform = document.getElementById('avAudioWaveform');
    this.avScreenPreflight = document.getElementById('avScreenPreflight');
    this.avScreenMicCheckbox = document.getElementById('avScreenMicCheckbox');
    this.avStartScreenSelectBtn = document.getElementById('avStartScreenSelectBtn');
    this.avPermissionError = document.getElementById('avPermissionError');
    this.avPermissionErrorTitle = document.getElementById('avPermissionErrorTitle');
    this.avPermissionErrorDesc = document.getElementById('avPermissionErrorDesc');
    this.avPermissionRetryBtn = document.getElementById('avPermissionRetryBtn');
    this.avCountdownOverlay = document.getElementById('avCountdownOverlay');
    this.avCountdownNumber = document.getElementById('avCountdownNumber');
    this.avRecordingBadge = document.getElementById('avRecordingBadge');
    this.avRecordingTimerText = document.getElementById('avRecordingTimerText');
    this.avCaptureView = document.getElementById('avCaptureView');
    this.avReviewView = document.getElementById('avReviewView');
    this.avReviewMediaWrap = document.getElementById('avReviewMediaWrap');
    this.avPhotoControls = document.getElementById('avPhotoControls');
    this.avVideoControls = document.getElementById('avVideoControls');
    this.avAudioControls = document.getElementById('avAudioControls');
    this.avScreenControls = document.getElementById('avScreenControls');
    this.avReviewControls = document.getElementById('avReviewControls');
    this.avShutterBtn = document.getElementById('avShutterBtn');
    this.avMirrorToggleBtn = document.getElementById('avMirrorToggleBtn');
    this.avRecordVideoBtn = document.getElementById('avRecordVideoBtn');
    this.avRecordAudioBtn = document.getElementById('avRecordAudioBtn');
    this.avStopScreenBtn = document.getElementById('avStopScreenBtn');
    this.avRetakeBtn = document.getElementById('avRetakeBtn');
    this.avSaveMediaBtn = document.getElementById('avSaveMediaBtn');

    // AV Studio State
    this.avCurrentMode = 'photo';
    this.avActiveStream = null;
    this.avMediaRecorder = null;
    this.avRecordedChunks = [];
    this.avCapturedBlob = null;
    this.avCapturedType = null;
    this.avCapturedPreviewUrl = null;
    this.avAudioContext = null;
    this.avAudioAnalyser = null;
    this.avWaveformAnimFrame = null;
    this.avRecordingInterval = null;
    this.avRecordingSeconds = 0;
    this.avPhotoTimerSeconds = 0;
    this.avCountdownInterval = null;
    this.avIsMirrored = true;

    // Drawing Whiteboard Modal Elements
    this.drawModal = document.getElementById('drawModal');
    this.drawModalCloseBtn = document.getElementById('drawModalCloseBtn');
    this.drawSaveBtn = document.getElementById('drawSaveBtn');
    this.drawStageContainer = document.getElementById('drawStageContainer');
    this.drawCanvas = document.getElementById('drawCanvas');
    this.drawToolbar = document.getElementById('drawToolbar');
    this.drawUndoBtn = document.getElementById('drawUndoBtn');
    this.drawRedoBtn = document.getElementById('drawRedoBtn');
    this.drawBgToggleBtn = document.getElementById('drawBgToggleBtn');
    this.drawClearBtn = document.getElementById('drawClearBtn');
    this.drawColorPalette = document.getElementById('drawColorPalette');

    this.drawCurrentTool = 'pen';
    this.drawStrokeSize = 3;
    this.drawStrokeColor = '#000000';
    this.drawIsDarkBg = false;
    this.drawUndoStack = [];
    this.drawRedoStack = [];
    this.isDrawing = false;
    this.drawLastX = 0;
    this.drawLastY = 0;

    // Interactive Poll Modal Elements
    this.pollModal = document.getElementById('pollModal');
    this.pollModalCloseBtn = document.getElementById('pollModalCloseBtn');
    this.pollSaveBtn = document.getElementById('pollSaveBtn');
    this.pollQuestionInput = document.getElementById('pollQuestionInput');
    this.pollOptionsList = document.getElementById('pollOptionsList');
    this.pollAddOptionBtn = document.getElementById('pollAddOptionBtn');
    this.pollMultipleChoiceToggle = document.getElementById('pollMultipleChoiceToggle');

    // Location Map Picker Modal Elements
    this.locationModal = document.getElementById('locationModal');
    this.locationModalCloseBtn = document.getElementById('locationModalCloseBtn');
    this.locationSaveBtn = document.getElementById('locationSaveBtn');
    this.locationSearchInput = document.getElementById('locationSearchInput');
    this.locationResultsDropdown = document.getElementById('locationResultsDropdown');
    this.locationMapFrame = document.getElementById('locationMapFrame');
    this.locationPinLabel = document.getElementById('locationPinLabel');
    this.selectedLocation = null;
    this.locationSearchTimeout = null;

    // Link Modal Elements
    this.linkModal = document.getElementById('linkModal');
    this.linkModalCloseBtn = document.getElementById('linkModalCloseBtn');
    this.linkModalSubmitBtn = document.getElementById('linkModalSubmitBtn');
    this.linkModalUrlInput = document.getElementById('linkModalUrlInput');
    this.linkModalPasteBtn = document.getElementById('linkModalPasteBtn');
    this.linkModalPreviewBox = document.getElementById('linkModalPreviewBox');
    this.linkPreviewHost = document.getElementById('linkPreviewHost');
    this.linkPreviewTitle = document.getElementById('linkPreviewTitle');

    // AI Art Generator Modal Elements
    this.aiArtModal = document.getElementById('aiArtModal');
    this.aiArtModalCloseBtn = document.getElementById('aiArtModalCloseBtn');
    this.aiArtModalGenerateBtn = document.getElementById('aiArtModalGenerateBtn');
    this.aiArtPromptInput = document.getElementById('aiArtPromptInput');
    this.aiArtStylesList = document.getElementById('aiArtStylesList');
    this.aiArtExamplesList = document.getElementById('aiArtExamplesList');
    this.aiArtResultWrap = document.getElementById('aiArtResultWrap');
    this.aiArtLoadingShimmer = document.getElementById('aiArtLoadingShimmer');
    this.aiArtPreviewStage = document.getElementById('aiArtPreviewStage');
    this.aiArtResultImg = document.getElementById('aiArtResultImg');
    this.aiArtRegenerateBtn = document.getElementById('aiArtRegenerateBtn');
    this.aiArtAttachBtn = document.getElementById('aiArtAttachBtn');
    this.selectedAiStyle = 'Photo';
    this.currentAiArtAttachment = null;

    // Active Composer / Draft State & Edit Mode State
    this.activeDraftId = null;
    this.editingCardId = null;
    this.composerState = {
      selectedSectionId: null,
      selectedColor: 'white',
      attachment: null
    };

    this.draggedCard = null;
    this.dragSourceSectionId = null;

    this.state = this.loadState();
    this.init();
  }

  init() {
    this.renderDraftsDock();
    this.initPaletteSwatches();
    this.initSectionContextMenu();
    this.initCardContextMenu();
    this.initBoardContextMenu();
    this.initEmojiPicker();
    this.initCardDetailModal();
    this.initScheduleModal();
    this.initAllToolsModal();
    this.initMicroComponents();
    this.initAvRecorderModal();
    this.initDrawModal();
    this.initPollModal();
    this.initLocationModal();
    this.initLinkModal();
    this.initAiArtModal();
    this.initCustomFieldBuilder();
    this.initCloudBackendUI();
    this.initAuthSystem();
    this.initDashboard();
    this.initLanding();
    this.initRouter();
    this.initSlideshow();
    this.initHorizontalBoardScroll();
    this.initComposerRichText();
    this.initWallResizeHandler();
    this.initShareDrawer();
    this.initSettingsDrawer();
    this.applyLoadedSettings();
    this.initMoreDrawer();
    this.attachEventListeners();

    const isBoardVisible = this.boardContainer && this.boardContainer.style.display !== 'none';
    if (isBoardVisible) {
      if (this.backend && this.backend.isConnected) {
        this.syncFromCloud();
      } else {
        this.showToast('Supabase backend not connected.');
      }
    }
  }

  getR2AuthContext() {
    const user = this.backend?.currentUser || null;
    return {
      userId: user && !user.isGuest ? user.id : null,
      authToken: this.backend?.getAccessToken ? this.backend.getAccessToken() : (user?.session?.access_token || ''),
      boardId: this.currentBoardId || this.backend?.activeBoardId || 'board-default-physics'
    };
  }

  getDraftStorageKey(boardId = this.currentBoardId) {
    return `padles_drafts_${boardId || 'default'}`;
  }

  loadSavedDrafts(boardId = this.currentBoardId) {
    try {
      const key = this.getDraftStorageKey(boardId);
      const raw = localStorage.getItem(key) || sessionStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  loadState() {
    const state = {
      author: '',
      title: 'Untitled Board',
      sections: [],
      drafts: [],
      customFields: []
    };

    if (!state.drafts || state.drafts.length === 0) {
      state.drafts = this.loadSavedDrafts(this.currentBoardId);
    }

    if (!state.customFields) {
      state.customFields = [];
    }

    if (!state.settings) {
      state.settings = {
        title: state.title || 'Untitled Board',
        description: state.description || '',
        icon: state.icon || '',
        wallpaper: state.wallpaperTheme || 'aurora',
        colorScheme: 'dark',
        font: 'niagara',
        postSize: 'standard',
        layoutFormat: 'columns',
        sortBy: 'manual',
        newPostPosition: 'last',
        showAuthorAndTime: true,
        commentsEnabled: true,
        reactionsPreset: 'all',
        moderation: 'auto',
        copyProtection: 'none',
        url: window.location.href
      };
    }

    return state;
  }

  saveState() {
    try {
      const lightweightDrafts = (this.state?.drafts || []).map(d => ({
        id: d.id,
        draftNumber: d.draftNumber,
        sectionId: d.sectionId,
        subject: d.subject || '',
        title: d.title || '',
        body: d.body || '',
        color: d.color || 'white'
      }));
      localStorage.setItem(this.getDraftStorageKey(), JSON.stringify(lightweightDrafts));
    } catch (e) {
      console.warn('Failed to save drafts to localStorage:', e);
    }
  }

  requireAuth(actionLabel = 'perform this action') {
    if (!this.isUserLoggedIn()) {
      this.showToast(`Sign in to ${actionLabel}`);
      this.openAuthModal('login');
      return false;
    }
    return true;
  }

  isUserLoggedIn() {
    const user = this.backend?.currentUser;
    if (user && !user.isGuest && user.id) return true;
    try {
      const stored = localStorage.getItem('padles_auth_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.id && !parsed.isGuest) return true;
      }
    } catch (_) { }
    return false;
  }

  isBoardOwner() {
    if (!this.isUserLoggedIn()) return false;
    if (this.backend?.isAdmin?.()) return true;
    const user = this.backend?.currentUser || JSON.parse(localStorage.getItem('padles_auth_user') || '{}');
    const boardAuthorId = this.state.board?.author_id || this.state.author_id;
    if (!boardAuthorId) return true;
    if (boardAuthorId === user.id) return true;
    return false;
  }

  canEditCard(card) {
    if (!this.isUserLoggedIn()) return false;
    if (this.backend?.isAdmin?.()) return true;
    if (this.isBoardOwner()) return true;
    const user = this.backend?.currentUser || JSON.parse(localStorage.getItem('padles_auth_user') || '{}');
    if (card?.authorId && card.authorId === user.id) return true;
    if ((!this.backend || !this.backend.isConnected) && !card?.authorId) return true;
    return false;
  }

  renderBoard() {
    document.body.classList.remove('is-loading-board');
    // Dynamic Board Header, Title, Author & Wallpaper Synchronization
    const title = this.state.board?.title || this.state.boardTitle || this.state.title;
    const author = this.state.boardAuthor || this.state.author || this.state.board?.author;
    if (this.boardTitle && title) {
      this.boardTitle.textContent = title;
      if (this.boardContainer && this.boardContainer.style.display !== 'none') {
        document.title = `${title} — Padles`;
      }
    }
    const authorEl = document.getElementById('boardAuthor');
    if (authorEl && author) {
      authorEl.textContent = author;
    }

    const wallpaper = this.state.board?.wallpaper || 'aurora';
    document.body.classList.remove('aurora-theme', 'oceanic-theme', 'sunset-theme', 'charcoal-theme');
    if (wallpaper === 'oceanic') {
      document.body.classList.add('oceanic-theme');
    } else if (wallpaper === 'sunset') {
      document.body.classList.add('sunset-theme');
    } else if (wallpaper === 'charcoal') {
      document.body.classList.add('charcoal-theme');
    } else {
      document.body.classList.add('aurora-theme');
    }

    if (this._leafletMap) {
      this._leafletMap.remove();
      this._leafletMap = null;
    }

    this.sectionsTrack.innerHTML = '';
    const bannerZone = document.getElementById('boardBlocksBannerZone');
    if (bannerZone) {
      bannerZone.innerHTML = '';
      bannerZone.hidden = true;
    }
    const activeFormat = this.state.settings?.layoutFormat || document.body.dataset.layoutFormat || 'columns';
    document.body.dataset.layoutFormat = activeFormat;

    if (activeFormat === 'wall') {
      this.renderWallLayout();
      this.refreshCountdownDisplays();
      this.syncBoardPermissionUI();
      return;
    }
    if (activeFormat === 'grid') {
      this.renderGridLayout();
      this.refreshCountdownDisplays();
      this.syncBoardPermissionUI();
      return;
    }
    if (activeFormat === 'stream') {
      this.renderStreamLayout();
      this.refreshCountdownDisplays();
      this.syncBoardPermissionUI();
      return;
    }
    if (activeFormat === 'rows') {
      this.renderRowsLayout();
      this.refreshCountdownDisplays();
      this.syncBoardPermissionUI();
      return;
    }
    if (activeFormat === 'timeline') {
      this.renderBoardBlocksBannerZone();
      this.renderTimelineLayout();
      this.refreshCountdownDisplays();
      this.syncBoardPermissionUI();
      return;
    }
    if (activeFormat === 'table') {
      this.renderBoardBlocksBannerZone();
      this.renderTableLayout();
      this.refreshCountdownDisplays();
      this.syncBoardPermissionUI();
      return;
    }
    if (activeFormat === 'free') {
      this.renderBoardBlocksBannerZone();
      this.renderFreeformLayout();
      this.refreshCountdownDisplays();
      this.syncBoardPermissionUI();
      return;
    }
    if (activeFormat === 'map') {
      this.renderBoardBlocksBannerZone();
      this.renderMapLayout();
      this.refreshCountdownDisplays();
      this.syncBoardPermissionUI();
      return;
    }

    this.renderBoardBlocksBannerZone();

    this.state.sections.forEach(section => {
      const secStyle = this.getSectionStyle(section.id);
      const count = (section.cards || []).length;
      const sectionCol = document.createElement('div');
      sectionCol.className = `section-column${secStyle.collapsed ? ' is-collapsed' : ''}`;
      sectionCol.id = section.id;
      sectionCol.style.setProperty('--sec-bar-bg', secStyle.bg);
      sectionCol.style.setProperty('--sec-bar-accent', secStyle.accent);
      sectionCol.style.setProperty('--sec-bar-text', secStyle.text);

      if (secStyle.collapsed) {
        const rail = document.createElement('div');
        rail.className = 'section-collapsed-rail';
        rail.title = `Expand ${section.title}`;
        rail.innerHTML = `
          <button type="button" class="section-expand-rail-btn" aria-label="Expand ${this.escapeHtml(section.title)}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
          ${secStyle.icon ? `<span class="section-collapsed-icon">${this.escapeHtml(secStyle.icon)}</span>` : ''}
          <span class="section-collapsed-title">${this.escapeHtml(section.title)}</span>
          <span class="section-post-count-pill section-collapsed-count">${count}</span>
        `;
        rail.addEventListener('click', () => {
          this.toggleSectionCollapsed(section.id);
        });
        rail.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.openSectionContextMenu(section.id, rail, e);
        });
        sectionCol.appendChild(rail);
        this.sectionsTrack.appendChild(sectionCol);
        return;
      }

      // Section Header (Padlet Folder Tab / Pill / Underline)
      const headerBox = document.createElement('div');
      headerBox.className = 'section-header-box';
      headerBox.innerHTML = `
        <div class="section-title-capsule">
          <div class="section-title-body">
            ${secStyle.icon ? `<span class="section-icon-prefix">${this.escapeHtml(secStyle.icon)}</span>` : ''}
            <h2 class="section-title-text" title="${this.escapeHtml(section.title)}">${this.escapeHtml(section.title)}</h2>
            <span class="section-post-count-pill">${count}</span>
            <button type="button" class="section-collapse-btn" title="Collapse section" aria-label="Collapse ${this.escapeHtml(section.title)}">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
          </div>
          <div class="section-title-skew"></div>
          <button class="section-menu-btn" title="Section actions" aria-label="Section actions" data-section-id="${section.id}">
            <svg viewBox="0 0 32 32" height="16" width="16" fill="currentColor"><path d="M16 10a3.143 3.143 0 1 1 0-6.286A3.143 3.143 0 0 1 16 10m0 9.143a3.143 3.143 0 1 1 0-6.286 3.143 3.143 0 0 1 0 6.286m-3.143 6a3.143 3.143 0 1 0 6.286 0 3.143 3.143 0 0 0-6.286 0"/></svg>
          </button>
        </div>
        ${secStyle.description ? `<p class="section-description-text">${this.escapeHtml(secStyle.description)}</p>` : ''}
        <button class="section-add-btn" title="Add post to ${this.escapeHtml(section.title)}" aria-label="Add post to ${this.escapeHtml(section.title)}">
          <svg viewBox="0 0 32 32" height="16" width="16" fill="currentColor"><path d="M15.984 3.319A1 1 0 0 0 15 4.333V15H4.333a1 1 0 0 0-.936.614A1 1 0 0 0 4.333 17H15v10.667a1 1 0 0 0 .614.937q.185.077.386.077a.8.8 0 0 0 .386-.077 1 1 0 0 0 .542-.55c.049-.123.074-.255.072-.387V17h10.667a1 1 0 0 0 .716-.288 1.004 1.004 0 0 0 0-1.424 1 1 0 0 0-.716-.288H17V4.333a1 1 0 0 0-.293-.722 1 1 0 0 0-.722-.292z"/></svg>
        </button>
      `;

      const titleEl = headerBox.querySelector('.section-title-text');
      if (titleEl) {
        titleEl.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          if (this.isBoardOwner()) {
            this.startInlineSectionRename(section.id);
          }
        });
      }

      headerBox.querySelector('.section-collapse-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleSectionCollapsed(section.id);
      });

      const menuBtn = headerBox.querySelector('.section-menu-btn');
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openSectionContextMenu(section.id, menuBtn);
      });

      const addBtn = headerBox.querySelector('.section-add-btn');
      addBtn.addEventListener('click', () => {
        this.openComposer(section.id);
      });

      // Cards Stack Container
      const cardsStack = document.createElement('div');
      cardsStack.className = 'section-cards-stack';
      cardsStack.dataset.sectionId = section.id;

      this.setupDropZone(cardsStack, section.id);

      // Render cards in this section
      (section.cards || []).forEach(card => {
        const cardEl = this.renderCardElement(card, section.id);
        cardsStack.appendChild(cardEl);
      });

      sectionCol.appendChild(headerBox);
      sectionCol.appendChild(cardsStack);
      sectionCol.addEventListener('contextmenu', (e) => {
        if (e.target.closest('.padlet-card')) return;
        e.preventDefault();
        e.stopPropagation();
        this.openSectionContextMenu(section.id, headerBox, e);
      });
      this.sectionsTrack.appendChild(sectionCol);
    });
    this.refreshCountdownDisplays();
    this.syncBoardPermissionUI();
  }

  getWallColumnCount() {
    const width = this.boardContainer?.clientWidth || window.innerWidth || 1200;
    return Math.max(1, Math.min(6, Math.floor((width - 48) / 284)));
  }

  initWallResizeHandler() {
    if (this._wallResizeInit) return;
    this._wallResizeInit = true;
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if ((document.body.dataset.layoutFormat || 'columns') !== 'wall') return;
      if (!this.boardContainer || this.boardContainer.style.display === 'none') return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nextCols = this.getWallColumnCount();
        if (nextCols !== this._lastWallColCount) {
          this.renderBoard();
        }
      }, 120);
    });
  }

  getSectionColorPalette() {
    return {
      default: { label: 'Teal', bg: '#014e62', accent: '#38bdf8', text: '#ffffff' },
      'pastel-blush': { label: 'Blush Pastel', bg: '#fecdd3', accent: '#f43f5e', text: '#111111' },
      'pastel-butter': { label: 'Butter Pastel', bg: '#fde68a', accent: '#d97706', text: '#111111' },
      'pastel-mint': { label: 'Mint Pastel', bg: '#a7f3d0', accent: '#059669', text: '#111111' },
      'pastel-lavender': { label: 'Lavender Pastel', bg: '#ddd6fe', accent: '#7c3aed', text: '#111111' },
      'mat-coral': { label: 'Material Coral', bg: '#e57373', accent: '#ffcdd2', text: '#ffffff' },
      'mat-teal': { label: 'Material Teal', bg: '#26a69a', accent: '#b2dfdb', text: '#ffffff' },
      'mat-sky': { label: 'Material Sky', bg: '#42a5f5', accent: '#bbdefb', text: '#ffffff' },
      'mat-indigo': { label: 'Material Indigo', bg: '#5c6bc0', accent: '#c5cae9', text: '#ffffff' },
      glass: { label: 'Glass', bg: 'rgba(17, 17, 17, 0.45)', accent: '#ffffff', text: '#ffffff' }
    };
  }

  getCollapsedSectionsKey(boardId = this.currentBoardId) {
    return `padles_collapsed_sections_${boardId || 'default'}`;
  }

  getSessionCollapsedSections() {
    try {
      const raw = sessionStorage.getItem(this.getCollapsedSectionsKey());
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  setSessionSectionCollapsed(sectionId, isCollapsed) {
    try {
      const map = this.getSessionCollapsedSections();
      if (isCollapsed) {
        map[sectionId] = true;
      } else {
        delete map[sectionId];
      }
      sessionStorage.setItem(this.getCollapsedSectionsKey(), JSON.stringify(map));
    } catch { /* ignore storage quota */ }
  }

  getSectionStyle(sectionId) {
    const palette = this.getSectionColorPalette();
    const legacyAliases = {
      coral: 'mat-coral',
      amber: 'pastel-butter',
      emerald: 'mat-teal',
      ocean: 'mat-sky',
      purple: 'pastel-lavender',
      slate: 'mat-indigo'
    };
    const raw = this.state?.settings?.sectionStyles?.[sectionId] || {};
    const mappedColor = legacyAliases[raw.color] || raw.color;
    const colorKey = palette[mappedColor] ? mappedColor : 'default';
    const colors = palette[colorKey];
    const collapsedMap = this.getSessionCollapsedSections();
    return {
      color: colorKey,
      bg: colors.bg,
      accent: colors.accent,
      text: colors.text || '#ffffff',
      icon: typeof raw.icon === 'string' ? raw.icon : '',
      description: typeof raw.description === 'string' ? raw.description : '',
      collapsed: Boolean(collapsedMap[sectionId])
    };
  }

  updateSectionStyle(sectionId, patch, { syncCloud = true } = {}) {
    if (!this.state.settings) this.state.settings = {};
    if (!this.state.settings.sectionStyles || typeof this.state.settings.sectionStyles !== 'object') {
      this.state.settings.sectionStyles = {};
    }
    const prev = this.state.settings.sectionStyles[sectionId] || {};
    this.state.settings.sectionStyles[sectionId] = { ...prev, ...patch };
    this.saveState();
    this.renderBoard();
    if (syncCloud && this.isBoardOwner()) {
      this.syncSettingsToCloud();
    }
  }

  toggleSectionCollapsed(sectionId) {
    const cur = this.getSectionStyle(sectionId).collapsed;
    this.setSessionSectionCollapsed(sectionId, !cur);
    this.renderBoard();
  }

  createLayoutSectionHeader(section) {
    const secStyle = this.getSectionStyle(section.id);
    const header = document.createElement('div');
    header.className = `layout-section-divider${secStyle.collapsed ? ' is-collapsed' : ''}`;
    header.id = section.id;
    header.style.setProperty('--sec-bar-bg', secStyle.bg);
    header.style.setProperty('--sec-bar-accent', secStyle.accent);
    header.style.setProperty('--sec-bar-text', secStyle.text);
    const count = (section.cards || []).length;

    header.innerHTML = `
      <div class="layout-section-divider-main">
        <div class="layout-section-divider-left">
          <button type="button" class="layout-section-collapse-btn" title="${secStyle.collapsed ? 'Expand' : 'Collapse'} section" aria-label="${secStyle.collapsed ? 'Expand' : 'Collapse'} ${this.escapeHtml(section.title)}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2">
              ${secStyle.collapsed ? '<polyline points="9 18 15 12 9 6"/>' : '<polyline points="6 9 12 15 18 9"/>'}
            </svg>
          </button>
          ${secStyle.icon ? `<span class="section-icon-prefix">${this.escapeHtml(secStyle.icon)}</span>` : ''}
          <h2 class="section-title-text layout-section-title" title="${this.escapeHtml(section.title)}">${this.escapeHtml(section.title)}</h2>
          <span class="layout-section-count">${count}</span>
        </div>
        <div class="layout-section-divider-actions">
          <button type="button" class="section-add-btn layout-section-add-btn" title="Add post to ${this.escapeHtml(section.title)}" aria-label="Add post to ${this.escapeHtml(section.title)}">
            <svg viewBox="0 0 32 32" height="14" width="14" fill="currentColor" aria-hidden="true"><path d="M15.984 3.319A1 1 0 0 0 15 4.333V15H4.333a1 1 0 0 0-.936.614A1 1 0 0 0 4.333 17H15v10.667a1 1 0 0 0 .614.937q.185.077.386.077a.8.8 0 0 0 .386-.077 1 1 0 0 0 .542-.55c.049-.123.074-.255.072-.387V17h10.667a1 1 0 0 0 .716-.288 1.004 1.004 0 0 0 0-1.424 1 1 0 0 0-.716-.288H17V4.333a1 1 0 0 0-.293-.722 1 1 0 0 0-.722-.292z"/></svg>
            <span>Add post</span>
          </button>
          <button type="button" class="section-menu-btn layout-section-menu-btn" title="Section actions" aria-label="Section actions" data-section-id="${section.id}">
            <svg viewBox="0 0 32 32" height="16" width="16" fill="currentColor" aria-hidden="true"><path d="M16 10a3.143 3.143 0 1 1 0-6.286A3.143 3.143 0 0 1 16 10m0 9.143a3.143 3.143 0 1 1 0-6.286 3.143 3.143 0 0 1 0 6.286m-3.143 6a3.143 3.143 0 1 0 6.286 0 3.143 3.143 0 0 0-6.286 0"/></svg>
          </button>
        </div>
      </div>
      ${secStyle.description && !secStyle.collapsed ? `<p class="section-description-text layout-section-desc">${this.escapeHtml(secStyle.description)}</p>` : ''}
    `;

    header.querySelector('.layout-section-collapse-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleSectionCollapsed(section.id);
    });
    header.querySelector('.section-title-text')?.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      if (this.isBoardOwner()) {
        this.startInlineSectionRename(section.id);
      }
    });
    header.querySelector('.section-add-btn')?.addEventListener('click', () => {
      this.openComposer(section.id);
    });
    const menuBtn = header.querySelector('.section-menu-btn');
    menuBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.openSectionContextMenu(section.id, menuBtn);
    });
    header.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.openSectionContextMenu(section.id, header, e);
    });

    return header;
  }

  estimateCardHeight(card) {
    let h = 76;
    if (card.subject || card.title) h += 32;
    const rawBody = (card.body || card.content?.body || card.content?.intro || '').replace(/<[^>]+>/g, '');
    if (rawBody) {
      h += Math.min(260, Math.ceil(rawBody.length / 34) * 20);
    }
    if (card.attachment) {
      const t = card.attachment.type;
      h += (t === 'image' || t === 'video' || t === 'drawing' || t === 'location') ? 185 : 88;
    }
    return h;
  }

  renderWallLayout() {
    const sections = this.state.sections || [];
    const showHeaders = sections.length > 1;
    const colCount = this.getWallColumnCount();
    this._lastWallColCount = colCount;

    const groups = showHeaders
      ? sections
      : [{ id: sections[0]?.id || 'default', title: sections[0]?.title || '', cards: sections.flatMap(s => (s.cards || []).map(c => ({ card: c, sectionId: s.id }))) }];

    const renderedBlockIds = new Set();
    this.appendBoardBlocksForSlot(this.sectionsTrack, null, renderedBlockIds);

    groups.forEach(group => {
      const sectionWrap = document.createElement('div');
      sectionWrap.className = 'layout-section-group';

      if (showHeaders) {
        sectionWrap.appendChild(this.createLayoutSectionHeader(group));
        if (this.getSectionStyle(group.id).collapsed) {
          this.sectionsTrack.appendChild(sectionWrap);
          this.appendBoardBlocksForSlot(this.sectionsTrack, group.id, renderedBlockIds);
          return;
        }
      }

      const items = showHeaders
        ? (group.cards || []).map(c => ({ card: c, sectionId: group.id }))
        : group.cards;

      const createMasonryRun = () => {
        const masonryWrap = document.createElement('div');
        masonryWrap.className = 'wall-masonry-columns';
        this.setupDropZone(masonryWrap, group.id);
        const cols = [];
        const colWeights = [];
        for (let i = 0; i < colCount; i++) {
          const col = document.createElement('div');
          col.className = 'wall-masonry-col';
          masonryWrap.appendChild(col);
          cols.push(col);
          colWeights.push(0);
        }
        return { masonryWrap, cols, colWeights };
      };

      let currentRun = null;
      const flushRun = () => {
        if (currentRun) {
          sectionWrap.appendChild(currentRun.masonryWrap);
          currentRun = null;
        }
      };

      if (items.length === 0) {
        currentRun = createMasonryRun();
        flushRun();
      } else {
        items.forEach(({ card, sectionId }) => {
          const isFullWidthMicro = card.attachment?.type === 'micro-component' && card.attachment?.fullWidth !== false;
          if (isFullWidthMicro) {
            flushRun();
            sectionWrap.appendChild(this.renderCardElement(card, sectionId));
            return;
          }
          if (!currentRun) {
            currentRun = createMasonryRun();
          }
          let bestIdx = 0;
          for (let i = 1; i < colCount; i++) {
            if (currentRun.colWeights[i] < currentRun.colWeights[bestIdx]) {
              bestIdx = i;
            }
          }
          const cardEl = this.renderCardElement(card, sectionId);
          currentRun.cols[bestIdx].appendChild(cardEl);
          currentRun.colWeights[bestIdx] += this.estimateCardHeight(card) + 16;
        });
        flushRun();
      }

      this.sectionsTrack.appendChild(sectionWrap);
      this.appendBoardBlocksForSlot(this.sectionsTrack, group.id, renderedBlockIds);
    });

    this.appendOrphanBoardBlocks(this.sectionsTrack, renderedBlockIds);
  }

  renderGridLayout() {
    const sections = this.state.sections || [];
    const showHeaders = sections.length > 1;
    const groups = showHeaders
      ? sections
      : [{ id: sections[0]?.id || 'default', title: sections[0]?.title || '', cards: sections.flatMap(s => (s.cards || []).map(c => ({ card: c, sectionId: s.id }))) }];

    const renderedBlockIds = new Set();
    this.appendBoardBlocksForSlot(this.sectionsTrack, null, renderedBlockIds);

    groups.forEach(group => {
      const sectionWrap = document.createElement('div');
      sectionWrap.className = 'layout-section-group';

      if (showHeaders) {
        sectionWrap.appendChild(this.createLayoutSectionHeader(group));
        if (this.getSectionStyle(group.id).collapsed) {
          this.sectionsTrack.appendChild(sectionWrap);
          this.appendBoardBlocksForSlot(this.sectionsTrack, group.id, renderedBlockIds);
          return;
        }
      }

      const matrix = document.createElement('div');
      matrix.className = 'grid-cards-matrix';
      this.setupDropZone(matrix, group.id);

      const items = showHeaders
        ? (group.cards || []).map(c => ({ card: c, sectionId: group.id }))
        : group.cards;

      items.forEach(({ card, sectionId }) => {
        matrix.appendChild(this.renderCardElement(card, sectionId));
      });

      sectionWrap.appendChild(matrix);
      this.sectionsTrack.appendChild(sectionWrap);
      this.appendBoardBlocksForSlot(this.sectionsTrack, group.id, renderedBlockIds);
    });

    this.appendOrphanBoardBlocks(this.sectionsTrack, renderedBlockIds);
  }

  renderStreamLayout() {
    const sections = this.state.sections || [];
    const showHeaders = sections.length > 1;
    const wrapper = document.createElement('div');
    wrapper.className = 'stream-feed-wrapper';

    const renderedBlockIds = new Set();
    this.appendBoardBlocksForSlot(wrapper, null, renderedBlockIds);

    const groups = showHeaders
      ? sections
      : [{ id: sections[0]?.id || 'default', title: sections[0]?.title || '', cards: sections.flatMap(s => (s.cards || []).map(c => ({ card: c, sectionId: s.id }))) }];

    groups.forEach(group => {
      const sectionWrap = document.createElement('div');
      sectionWrap.className = 'layout-section-group';

      if (showHeaders) {
        sectionWrap.appendChild(this.createLayoutSectionHeader(group));
        if (this.getSectionStyle(group.id).collapsed) {
          wrapper.appendChild(sectionWrap);
          this.appendBoardBlocksForSlot(wrapper, group.id, renderedBlockIds);
          return;
        }
      }

      const list = document.createElement('div');
      list.className = 'stream-cards-list';
      this.setupDropZone(list, group.id);

      const items = showHeaders
        ? (group.cards || []).map(c => ({ card: c, sectionId: group.id }))
        : group.cards;

      items.forEach(({ card, sectionId }) => {
        list.appendChild(this.renderCardElement(card, sectionId));
      });

      sectionWrap.appendChild(list);
      wrapper.appendChild(sectionWrap);
      this.appendBoardBlocksForSlot(wrapper, group.id, renderedBlockIds);
    });

    this.appendOrphanBoardBlocks(wrapper, renderedBlockIds);
    this.sectionsTrack.appendChild(wrapper);
  }

  renderRowsLayout() {
    const lanesContainer = document.createElement('div');
    lanesContainer.className = 'rows-lanes-container';

    const renderedBlockIds = new Set();
    this.appendBoardBlocksForSlot(lanesContainer, null, renderedBlockIds);

    (this.state.sections || []).forEach(section => {
      const secStyle = this.getSectionStyle(section.id);
      const lane = document.createElement('section');
      lane.className = 'rows-lane';

      const header = this.createLayoutSectionHeader(section);
      header.classList.add('rows-lane-header');
      lane.appendChild(header);

      if (!secStyle.collapsed) {
        const track = document.createElement('div');
        track.className = 'rows-lane-track';
        track.dataset.sectionId = section.id;
        this.setupDropZone(track, section.id);

        (section.cards || []).forEach(card => {
          track.appendChild(this.renderCardElement(card, section.id));
        });

        if ((section.cards || []).length === 0) {
          const emptyHint = document.createElement('div');
          emptyHint.className = 'rows-lane-empty';
          emptyHint.textContent = 'No posts in this row yet';
          track.appendChild(emptyHint);
        }

        lane.appendChild(track);
      }
      lanesContainer.appendChild(lane);
      this.appendBoardBlocksForSlot(lanesContainer, section.id, renderedBlockIds);
    });

    this.appendOrphanBoardBlocks(lanesContainer, renderedBlockIds);
    this.sectionsTrack.appendChild(lanesContainer);
  }

  renderTimelineLayout() {
    const sections = this.state.sections || [];
    const showMilestones = sections.length > 1;

    const canvas = document.createElement('div');
    canvas.className = 'timeline-canvas';

    const axisLine = document.createElement('div');
    axisLine.className = 'timeline-axis-line';
    axisLine.setAttribute('aria-hidden', 'true');
    canvas.appendChild(axisLine);

    let stepIndex = 0;
    sections.forEach(section => {
      const secStyle = this.getSectionStyle(section.id);
      if (showMilestones) {
        const milestone = document.createElement('div');
        milestone.className = 'timeline-section-milestone';
        milestone.id = section.id;
        milestone.innerHTML = `
          <div class="timeline-milestone-pill" style="background: ${secStyle.bg}; color: ${secStyle.text};">
            ${secStyle.icon ? `<span class="section-icon-prefix">${this.escapeHtml(secStyle.icon)}</span>` : ''}
            <span class="section-title-text">${this.escapeHtml(section.title)}</span>
            <button type="button" class="section-add-btn timeline-milestone-add" title="Add post to ${this.escapeHtml(section.title)}" aria-label="Add post to ${this.escapeHtml(section.title)}">+</button>
          </div>
          <div class="timeline-node-dot is-milestone" style="background: ${secStyle.accent};"></div>
        `;
        milestone.querySelector('.section-title-text')?.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          if (this.isBoardOwner()) {
            this.startInlineSectionRename(section.id);
          }
        });
        milestone.querySelector('.section-add-btn')?.addEventListener('click', () => {
          this.openComposer(section.id);
        });
        canvas.appendChild(milestone);
      }

      (section.cards || []).forEach(card => {
        stepIndex += 1;
        const item = document.createElement('div');
        item.className = 'timeline-item';

        const timeLabel = card.createdAt
          ? this.formatTimeAgo(card.createdAt)
          : `#${stepIndex}`;

        item.innerHTML = `
          <div class="timeline-item-meta">${this.escapeHtml(timeLabel)}</div>
          <div class="timeline-node-dot" aria-hidden="true"></div>
          <div class="timeline-stem" aria-hidden="true"></div>
        `;
        item.appendChild(this.renderCardElement(card, section.id));
        canvas.appendChild(item);
      });
    });

    this.sectionsTrack.appendChild(canvas);
  }

  getCardReactionCount(card) {
    const entries = Object.values(card.emojiReactions || {});
    if (entries.length > 0) {
      return entries.reduce((sum, info) => sum + (Number(info?.count) || 0), 0);
    }
    return Number(card.reactions) || 0;
  }

  getPlainBodySnippet(card) {
    const raw = card.body || card.content?.body || card.content?.intro || card.attachment?.caption || '';
    if (!raw) return '';
    return String(raw)
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/(?:p|div|li)>/gi, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  renderTableLayout() {
    if (!this.tableSortState) {
      this.tableSortState = { key: 'section', dir: 'asc' };
    }
    const { key, dir } = this.tableSortState;
    const customFields = this.state.customFields || [];

    const rows = [];
    (this.state.sections || []).forEach(section => {
      (section.cards || []).forEach(card => {
        rows.push({
          section,
          card,
          subject: card.subject || card.title || 'Untitled',
          body: this.getPlainBodySnippet(card),
          attachment: card.attachment ? (card.attachment.title || card.attachment.type || 'Attachment') : '',
          sectionTitle: section.title || '',
          author: card.authorName || card.author || this.state.boardAuthor || 'Anonymous',
          reactions: this.getCardReactionCount(card)
        });
      });
    });

    const mult = dir === 'desc' ? -1 : 1;
    rows.sort((a, b) => {
      if (key === 'reactions') {
        return (a.reactions - b.reactions) * mult;
      }
      if (key.startsWith('cf:')) {
        const cfId = key.slice(3);
        const av = String(a.card.customFieldValues?.[cfId] || '').toLowerCase();
        const bv = String(b.card.customFieldValues?.[cfId] || '').toLowerCase();
        return av.localeCompare(bv) * mult;
      }
      const av = String(a[key] ?? '').toLowerCase();
      const bv = String(b[key] ?? '').toLowerCase();
      return av.localeCompare(bv) * mult;
    });

    const wrapper = document.createElement('div');
    wrapper.className = 'board-table-wrapper';

    const sortArrow = (colKey) => {
      if (key !== colKey) return '';
      return `<span class="board-table-sort-arrow">${dir === 'asc' ? '▲' : '▼'}</span>`;
    };

    const customThs = customFields.map(cf =>
      `<th data-sort-key="cf:${this.escapeHtml(cf.id)}">${this.escapeHtml(cf.name || cf.label || 'Field')}${sortArrow(`cf:${cf.id}`)}</th>`
    ).join('');

    const table = document.createElement('table');
    table.className = 'board-table';
    table.innerHTML = `
      <thead>
        <tr>
          <th data-sort-key="subject">Subject${sortArrow('subject')}</th>
          <th data-sort-key="body">Body${sortArrow('body')}</th>
          <th data-sort-key="attachment">Attachment${sortArrow('attachment')}</th>
          <th data-sort-key="sectionTitle">Section${sortArrow('sectionTitle')}</th>
          <th data-sort-key="author">Author${sortArrow('author')}</th>
          <th data-sort-key="reactions">Reactions${sortArrow('reactions')}</th>
          ${customThs}
          <th class="board-table-actions-col"></th>
        </tr>
      </thead>
      <tbody></tbody>
    `;

    table.querySelectorAll('thead th[data-sort-key]').forEach(th => {
      th.addEventListener('click', () => {
        const clickedKey = th.dataset.sortKey;
        if (this.tableSortState.key === clickedKey) {
          this.tableSortState.dir = this.tableSortState.dir === 'asc' ? 'desc' : 'asc';
        } else {
          this.tableSortState = { key: clickedKey, dir: 'asc' };
        }
        this.sectionsTrack.innerHTML = '';
        this.renderTableLayout();
        this.syncBoardPermissionUI();
      });
    });

    const tbody = table.querySelector('tbody');
    if (rows.length === 0) {
      const emptyTr = document.createElement('tr');
      emptyTr.innerHTML = `<td colspan="${7 + customFields.length}" class="board-table-empty">No posts on this board yet.</td>`;
      tbody.appendChild(emptyTr);
    } else {
      rows.forEach(row => {
        const tr = document.createElement('tr');
        tr.className = 'board-table-row';

        const customTds = customFields.map(cf =>
          `<td>${this.escapeHtml(row.card.customFieldValues?.[cf.id] || '—')}</td>`
        ).join('');

        tr.innerHTML = `
          <td class="board-table-subject-cell">${this.escapeHtml(row.subject)}</td>
          <td class="board-table-body-cell">${this.escapeHtml(row.body || '—')}</td>
          <td>${row.card.attachment ? `<span class="board-table-att-pill">${this.escapeHtml(row.card.attachment.type || 'link')}</span> ${this.escapeHtml(row.attachment)}` : '—'}</td>
          <td><span class="board-table-section-pill">${this.escapeHtml(row.sectionTitle)}</span></td>
          <td>${this.escapeHtml(row.author)}</td>
          <td>${row.reactions}</td>
          ${customTds}
          <td class="board-table-actions-cell">
            <button type="button" class="board-table-menu-btn" aria-label="Post actions" title="Post actions">
              <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M16 10a3.143 3.143 0 1 1 0-6.286A3.143 3.143 0 0 1 16 10m0 9.143a3.143 3.143 0 1 1 0-6.286 3.143 3.143 0 0 1 0 6.286m-3.143 6a3.143 3.143 0 1 0 6.286 0 3.143 3.143 0 0 0-6.286 0"/></svg>
            </button>
          </td>
        `;

        tr.addEventListener('click', () => {
          this.openCardDetailModal(row.card.id);
        });

        const menuBtn = tr.querySelector('.board-table-menu-btn');
        menuBtn?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openCardContextMenu(row.card, menuBtn, e);
        });

        tbody.appendChild(tr);
      });
    }

    wrapper.appendChild(table);
    this.sectionsTrack.appendChild(wrapper);
  }

  ensureFreeformPosition(card, index) {
    if (!card.customFieldValues || typeof card.customFieldValues !== 'object') {
      card.customFieldValues = {};
    }
    const existing = card.customFieldValues._freeform;
    if (existing && typeof existing.x === 'number' && typeof existing.y === 'number') {
      if (!Array.isArray(existing.connections)) existing.connections = [];
      return existing;
    }
    const col = index % 4;
    const row = Math.floor(index / 4);
    const created = {
      x: 40 + col * 310,
      y: 72 + row * 260,
      connections: Array.isArray(existing?.connections) ? existing.connections : []
    };
    card.customFieldValues._freeform = created;
    return created;
  }

  renderFreeformLayout() {
    this._freeformConnectMode = Boolean(this._freeformConnectMode);
    this._freeformSourceCardId = null;

    const canvas = document.createElement('div');
    canvas.className = 'freeform-canvas';

    const toolbar = document.createElement('div');
    toolbar.className = 'freeform-toolbar';
    toolbar.innerHTML = `
      <button type="button" id="freeformConnectBtn" class="freeform-tool-btn ${this._freeformConnectMode ? 'active' : ''}">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
        <span>Connect posts</span>
      </button>
      <button type="button" id="freeformArrangeBtn" class="freeform-tool-btn">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1"></rect>
          <rect x="14" y="3" width="7" height="7" rx="1"></rect>
          <rect x="3" y="14" width="7" height="7" rx="1"></rect>
          <rect x="14" y="14" width="7" height="7" rx="1"></rect>
        </svg>
        <span>Auto-arrange</span>
      </button>
      <span id="freeformStatusHint" class="freeform-status-hint" ${this._freeformConnectMode ? '' : 'hidden'}>Click source post to link</span>
    `;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svgLayer = document.createElementNS(svgNS, 'svg');
    svgLayer.setAttribute('class', 'freeform-connectors-layer');
    svgLayer.innerHTML = `
      <defs>
        <marker id="freeformArrow" markerWidth="10" markerHeight="10" refX="8" refY="3.5" orient="auto">
          <polygon points="0 0, 9 3.5, 0 7" fill="#fec006"></polygon>
        </marker>
      </defs>
    `;
    canvas.appendChild(svgLayer);

    const flatItems = [];
    (this.state.sections || []).forEach(section => {
      (section.cards || []).forEach(card => {
        flatItems.push({ card, section });
      });
    });

    const nodeMap = new Map();
    let maxX = 1100;
    let maxY = 720;

    flatItems.forEach(({ card, section }, idx) => {
      const pos = this.ensureFreeformPosition(card, idx);
      maxX = Math.max(maxX, pos.x + 360);
      maxY = Math.max(maxY, pos.y + 320);

      const node = document.createElement('div');
      node.className = 'freeform-node';
      node.dataset.cardId = card.id;
      node.style.left = `${pos.x}px`;
      node.style.top = `${pos.y}px`;

      const cardEl = this.renderCardElement(card, section.id);
      cardEl.draggable = false;
      node.appendChild(cardEl);
      canvas.appendChild(node);
      nodeMap.set(card.id, { node, card, section });
    });

    canvas.style.minWidth = `${maxX}px`;
    canvas.style.minHeight = `${maxY}px`;

    const redrawFreeformConnectors = () => {
      svgLayer.querySelectorAll('path.freeform-connector-path').forEach(p => p.remove());
      const cw = canvas.scrollWidth || maxX;
      const ch = canvas.scrollHeight || maxY;
      svgLayer.setAttribute('width', cw);
      svgLayer.setAttribute('height', ch);

      flatItems.forEach(({ card }) => {
        const connections = card.customFieldValues?._freeform?.connections || [];
        const srcEntry = nodeMap.get(card.id);
        if (!srcEntry || connections.length === 0) return;

        const sx = srcEntry.node.offsetLeft + srcEntry.node.offsetWidth / 2;
        const sy = srcEntry.node.offsetTop + srcEntry.node.offsetHeight / 2;

        connections.forEach(targetId => {
          const dstEntry = nodeMap.get(targetId);
          if (!dstEntry || targetId === card.id) return;

          const tx = dstEntry.node.offsetLeft + dstEntry.node.offsetWidth / 2;
          const ty = dstEntry.node.offsetTop + dstEntry.node.offsetHeight / 2;
          const dx = Math.abs(tx - sx) * 0.45;
          const c1x = sx + (tx >= sx ? dx : -dx);
          const c2x = tx - (tx >= sx ? dx : -dx);

          const path = document.createElementNS(svgNS, 'path');
          path.setAttribute('class', 'freeform-connector-path');
          path.setAttribute('d', `M ${sx} ${sy} C ${c1x} ${sy}, ${c2x} ${ty}, ${tx} ${ty}`);
          path.setAttribute('marker-end', 'url(#freeformArrow)');
          svgLayer.appendChild(path);
        });
      });
    };

    const statusHint = toolbar.querySelector('#freeformStatusHint');
    const connectBtn = toolbar.querySelector('#freeformConnectBtn');
    const arrangeBtn = toolbar.querySelector('#freeformArrangeBtn');

    connectBtn?.addEventListener('click', () => {
      this._freeformConnectMode = !this._freeformConnectMode;
      this._freeformSourceCardId = null;
      connectBtn.classList.toggle('active', this._freeformConnectMode);
      nodeMap.forEach(({ node }) => node.classList.remove('is-connect-source'));
      if (statusHint) {
        statusHint.hidden = !this._freeformConnectMode;
        statusHint.textContent = 'Click source post to link';
      }
    });

    arrangeBtn?.addEventListener('click', () => {
      flatItems.forEach(({ card, section }, idx) => {
        const x = 40 + (idx % 4) * 310;
        const y = 72 + Math.floor(idx / 4) * 260;
        if (!card.customFieldValues) card.customFieldValues = {};
        const prev = card.customFieldValues._freeform || {};
        card.customFieldValues._freeform = { ...prev, x, y, connections: prev.connections || [] };
        const entry = nodeMap.get(card.id);
        if (entry) {
          entry.node.style.left = `${x}px`;
          entry.node.style.top = `${y}px`;
        }
        if (this.backend && this.backend.isConnected) {
          this.backend.updatePost(card, section.id).catch(() => {});
        }
      });
      this.saveState();
      redrawFreeformConnectors();
      this.showToast('Posts arranged cleanly');
    });

    // Pointer dragging & connection click handling
    nodeMap.forEach(({ node, card, section }) => {
      node.addEventListener('click', (e) => {
        if (!this._freeformConnectMode) return;
        if (e.target instanceof Element && e.target.closest('button, a, input, textarea, select')) return;
        e.preventDefault();
        e.stopPropagation();

        if (!this._freeformSourceCardId) {
          this._freeformSourceCardId = card.id;
          node.classList.add('is-connect-source');
          if (statusHint) statusHint.textContent = 'Click target post to toggle link';
          return;
        }

        if (this._freeformSourceCardId === card.id) {
          node.classList.remove('is-connect-source');
          this._freeformSourceCardId = null;
          if (statusHint) statusHint.textContent = 'Click source post to link';
          return;
        }

        const srcEntry = nodeMap.get(this._freeformSourceCardId);
        if (srcEntry) {
          srcEntry.node.classList.remove('is-connect-source');
          const srcCard = srcEntry.card;
          if (!srcCard.customFieldValues) srcCard.customFieldValues = {};
          const prev = srcCard.customFieldValues._freeform || this.ensureFreeformPosition(srcCard, 0);
          const conns = Array.isArray(prev.connections) ? [...prev.connections] : [];
          const existingIdx = conns.indexOf(card.id);
          if (existingIdx >= 0) {
            conns.splice(existingIdx, 1);
            this.showToast('Connection removed');
          } else {
            conns.push(card.id);
            this.showToast('Posts connected');
          }
          srcCard.customFieldValues._freeform = { ...prev, connections: conns };
          this.saveState();
          if (this.backend && this.backend.isConnected) {
            this.backend.updatePost(srcCard, srcEntry.section.id).catch(() => {});
          }
          redrawFreeformConnectors();
        }
        this._freeformSourceCardId = null;
        if (statusHint) statusHint.textContent = 'Click source post to link';
      }, true);

      node.addEventListener('pointerdown', (e) => {
        if (this._freeformConnectMode) return;
        if (e.button !== 0) return;
        if (e.target instanceof Element && e.target.closest('button, a, input, textarea, select, [contenteditable="true"], .reaction-pill, .reaction-add-btn, .card-dots-btn')) {
          return;
        }

        const startClientX = e.clientX;
        const startClientY = e.clientY;
        const origLeft = parseFloat(node.style.left) || 0;
        const origTop = parseFloat(node.style.top) || 0;
        let moved = false;

        node.setPointerCapture?.(e.pointerId);

        const onMove = (ev) => {
          const dx = ev.clientX - startClientX;
          const dy = ev.clientY - startClientY;
          if (!moved && Math.hypot(dx, dy) > 4) {
            moved = true;
            node.classList.add('is-dragging');
          }
          if (!moved) return;

          const nextX = Math.max(16, Math.round(origLeft + dx));
          const nextY = Math.max(56, Math.round(origTop + dy));
          node.style.left = `${nextX}px`;
          node.style.top = `${nextY}px`;

          canvas.style.minWidth = `${Math.max(parseInt(canvas.style.minWidth, 10) || 1100, nextX + 360)}px`;
          canvas.style.minHeight = `${Math.max(parseInt(canvas.style.minHeight, 10) || 720, nextY + 320)}px`;
          redrawFreeformConnectors();
        };

        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          node.classList.remove('is-dragging');
          if (!moved) return;

          const finalX = parseFloat(node.style.left) || origLeft;
          const finalY = parseFloat(node.style.top) || origTop;
          if (!card.customFieldValues) card.customFieldValues = {};
          const prev = card.customFieldValues._freeform || {};
          card.customFieldValues._freeform = {
            ...prev,
            x: finalX,
            y: finalY,
            connections: Array.isArray(prev.connections) ? prev.connections : []
          };
          this.saveState();
          if (this.backend && this.backend.isConnected) {
            this.backend.updatePost(card, section.id).catch(() => {});
          }
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    this.sectionsTrack.appendChild(toolbar);
    this.sectionsTrack.appendChild(canvas);
    requestAnimationFrame(() => redrawFreeformConnectors());
  }

  getCardCoordinates(card) {
    const mapMeta = card.customFieldValues?._map;
    if (mapMeta && Number.isFinite(Number(mapMeta.lat)) && Number.isFinite(Number(mapMeta.lng))) {
      return { lat: Number(mapMeta.lat), lng: Number(mapMeta.lng), name: mapMeta.name || '' };
    }
    const att = card.attachment;
    if (att && att.type === 'location' && Number.isFinite(Number(att.lat)) && Number.isFinite(Number(att.lng))) {
      return { lat: Number(att.lat), lng: Number(att.lng), name: att.title || att.address || '' };
    }
    return null;
  }

  renderMapLayout(retryCount = 0) {
    if (this._leafletMap) {
      this._leafletMap.remove();
      this._leafletMap = null;
    }

    const allEntries = [];
    (this.state.sections || []).forEach(section => {
      (section.cards || []).forEach(card => {
        allEntries.push({ card, section, coords: this.getCardCoordinates(card) });
      });
    });

    const pinned = allEntries.filter(item => item.coords !== null);
    const unpinned = allEntries.filter(item => item.coords === null);

    const shell = document.createElement('div');
    shell.className = 'board-map-shell';
    shell.innerHTML = `
      <div id="boardMapCanvas" class="board-map-canvas"></div>
      <div class="board-map-toolbar">
        <form id="mapSearchPlaceForm" class="board-map-search-form">
          <input type="text" id="mapSearchPlaceInput" class="board-map-search-input" placeholder="Search place or address..." autocomplete="off" />
          <button type="submit" id="mapSearchPlaceBtn" class="board-map-tool-btn">Search</button>
        </form>
        <button type="button" id="mapUnpinnedToggleBtn" class="board-map-tool-btn">
          Unpinned (${unpinned.length})
        </button>
      </div>
      <div id="mapPinBanner" class="board-map-pin-banner" hidden></div>
      <div id="mapUnpinnedDrawer" class="board-map-unpinned-drawer" hidden></div>
    `;

    this.sectionsTrack.innerHTML = '';
    this.sectionsTrack.appendChild(shell);

    const mapEl = shell.querySelector('#boardMapCanvas');
    if (typeof window.L === 'undefined') {
      mapEl.innerHTML = '<div class="board-map-loading">Loading Leaflet map library...</div>';
      if (retryCount < 10) {
        setTimeout(() => {
          if ((document.body.dataset.layoutFormat || '') === 'map') {
            this.renderMapLayout(retryCount + 1);
          }
        }, 250);
      }
      return;
    }

    const map = window.L.map(mapEl, { zoomControl: true }).setView([20, 0], 2);
    this._leafletMap = map;

    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map);

    const bounds = [];
    pinned.forEach(({ card, section, coords }) => {
      bounds.push([coords.lat, coords.lng]);
      const marker = window.L.marker([coords.lat, coords.lng]).addTo(map);
      const subject = this.escapeHtml(card.subject || card.title || 'Untitled');
      const snippet = this.escapeHtml(this.getPlainBodySnippet(card).slice(0, 120));
      const placeTag = coords.name ? `<div class="board-map-popup-place">${this.escapeHtml(coords.name)}</div>` : '';
      const popupWrap = document.createElement('div');
      popupWrap.className = 'board-map-popup';
      popupWrap.innerHTML = `
        ${placeTag}
        <strong class="board-map-popup-title">${subject}</strong>
        ${snippet ? `<p class="board-map-popup-body">${snippet}</p>` : ''}
        <button type="button" class="board-map-popup-open-btn">Open post</button>
      `;
      popupWrap.querySelector('.board-map-popup-open-btn')?.addEventListener('click', () => {
        this.openCardDetailModal(card.id);
      });
      marker.bindPopup(popupWrap);
    });

    if (bounds.length === 1) {
      map.setView(bounds[0], 11);
    } else if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [48, 48], maxZoom: 12 });
    }

    let pendingPinTarget = null;
    const pinBanner = shell.querySelector('#mapPinBanner');
    const unpinnedDrawer = shell.querySelector('#mapUnpinnedDrawer');
    const unpinnedToggleBtn = shell.querySelector('#mapUnpinnedToggleBtn');

    const enterPinMode = (entry) => {
      pendingPinTarget = entry;
      if (unpinnedDrawer) unpinnedDrawer.hidden = true;
      if (pinBanner) {
        pinBanner.hidden = false;
        pinBanner.innerHTML = `<span>Click anywhere on the map to pin <strong>${this.escapeHtml(entry.card.subject || entry.card.title || 'this post')}</strong></span> <button type="button" id="cancelMapPinBtn" class="board-map-cancel-pin-btn">Cancel</button>`;
        pinBanner.querySelector('#cancelMapPinBtn')?.addEventListener('click', () => {
          pendingPinTarget = null;
          pinBanner.hidden = true;
          mapEl.style.cursor = '';
        });
      }
      mapEl.style.cursor = 'crosshair';
    };

    if (unpinnedDrawer) {
      if (unpinned.length === 0) {
        unpinnedDrawer.innerHTML = '<div class="board-map-unpinned-empty">All posts are pinned on the map.</div>';
      } else {
        unpinned.forEach(entry => {
          const item = document.createElement('div');
          item.className = 'board-map-unpinned-item';
          item.innerHTML = `
            <div class="board-map-unpinned-title">${this.escapeHtml(entry.card.subject || entry.card.title || 'Untitled')}</div>
            <button type="button" class="board-map-pin-btn">Pin on map</button>
          `;
          item.querySelector('.board-map-pin-btn')?.addEventListener('click', () => enterPinMode(entry));
          unpinnedDrawer.appendChild(item);
        });
      }
    }

    unpinnedToggleBtn?.addEventListener('click', () => {
      if (unpinnedDrawer) unpinnedDrawer.hidden = !unpinnedDrawer.hidden;
    });

    map.on('click', (e) => {
      if (!pendingPinTarget) return;
      const { card, section } = pendingPinTarget;
      const { lat, lng } = e.latlng;
      if (!card.customFieldValues || typeof card.customFieldValues !== 'object') {
        card.customFieldValues = {};
      }
      card.customFieldValues._map = {
        lat: Number(lat.toFixed(6)),
        lng: Number(lng.toFixed(6)),
        name: ''
      };
      pendingPinTarget = null;
      mapEl.style.cursor = '';
      this.saveState();
      if (this.backend && this.backend.isConnected) {
        this.backend.updatePost(card, section.id).catch(() => {});
      }
      this.showToast('Post pinned on map!');
      this.renderMapLayout();
    });

    shell.querySelector('#mapSearchPlaceForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = shell.querySelector('#mapSearchPlaceInput')?.value?.trim();
      if (!q) return;
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`);
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const lat = Number(data[0].lat);
          const lng = Number(data[0].lon);
          map.flyTo([lat, lng], 12);
        } else {
          this.showToast('Location not found');
        }
      } catch (err) {
        this.showToast('Could not search location');
      }
    });

    setTimeout(() => {
      if (this._leafletMap === map) map.invalidateSize();
    }, 60);
  }

  syncBoardPermissionUI() {
    const isLoggedIn = this.isUserLoggedIn();
    const isOwner = this.isBoardOwner();
    const isBoardVisible = !this.boardContainer || this.boardContainer.style.display !== 'none';

    if (this.floatingPostContainer) {
      this.floatingPostContainer.style.display = (isLoggedIn && isBoardVisible) ? '' : 'none';
    }
    if (this.sectionsTrack) {
      this.sectionsTrack.querySelectorAll('.section-add-btn').forEach(btn => {
        btn.style.display = isLoggedIn ? '' : 'none';
      });
    }
    const addSectionWrapper = document.querySelector('.add-section-wrapper');
    if (addSectionWrapper) {
      addSectionWrapper.style.display = isOwner ? '' : 'none';
    }
    const surfaceSettingsBtn = document.getElementById('surfaceSettingsButton');
    if (surfaceSettingsBtn) {
      surfaceSettingsBtn.style.display = isOwner ? '' : 'none';
    }
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
      settingsBtn.style.display = isOwner ? '' : 'none';
    }
    if (this.boardContextMenu) {
      const addPostItem = this.boardContextMenu.querySelector('[data-action="board-add-post"]');
      const addCompItem = this.boardContextMenu.querySelector('[data-action="board-add-component"]');
      const addSecItem = this.boardContextMenu.querySelector('[data-action="board-add-section"]');
      const openSetItem = this.boardContextMenu.querySelector('[data-action="board-open-settings"]');
      if (addPostItem) addPostItem.style.display = isLoggedIn ? 'flex' : 'none';
      if (addCompItem) addCompItem.style.display = isOwner ? 'flex' : 'none';
      if (addSecItem) addSecItem.style.display = isOwner ? 'flex' : 'none';
      if (openSetItem) openSetItem.style.display = isOwner ? 'flex' : 'none';
    }
    const addCompBtn = document.getElementById('addComponentBtn');
    if (addCompBtn) {
      addCompBtn.style.display = isOwner ? '' : 'none';
    }
    if (!isBoardVisible) {
      const bz = document.getElementById('boardBlocksBannerZone');
      if (bz) bz.hidden = true;
    }
  }

  updateCardElement(cardId) {
    const existingEl = document.getElementById(cardId);
    const found = this.findCardAndSection ? this.findCardAndSection(cardId) : null;
    if (!existingEl || !found || !found.card || !found.section) {
      this.renderBoard();
      return;
    }
    const newEl = this.renderCardElement(found.card, found.section.id);
    existingEl.replaceWith(newEl);
  }

  renderCardElement(card, sectionId) {
    const el = document.createElement('article');
    const att = card.attachment;
    const isMicro = Boolean(att && att.type === 'micro-component');
    const colorClass = card.color === 'blue' ? 'color-blue' : (card.color === 'white' || card.color === 'default' ? 'color-default' : `color-${card.color || 'default'}`);
    const extraClasses = [
      'padlet-card',
      colorClass,
      isMicro ? 'is-micro-component' : '',
      isMicro && att.fullWidth !== false ? 'is-fullwidth-block' : '',
      isMicro && att.componentType === 'divider' ? 'is-micro-divider-card' : '',
      isMicro && att.componentType === 'text-block' && att.data?.tone === 'auto' ? 'is-micro-frameless' : ''
    ].filter(Boolean).join(' ');
    el.className = extraClasses;
    el.id = card.id;
    el.dataset.color = card.color || 'default';
    el.draggable = this.canEditCard(card);
    el.addEventListener('mouseenter', () => el.classList.add('is-hovered'));
    el.addEventListener('mouseleave', () => el.classList.remove('is-hovered'));

    // Apply custom palette if not default/blue
    if (!isMicro && card.color && card.color !== 'blue' && card.color !== 'white' && card.color !== 'default') {
      const pal = this.getPalette(card.color);
      if (pal) {
        el.style.backgroundColor = pal.cardBg;
      }
    }

    let pinnedHtml = '';
    if (card.pinned) {
      pinnedHtml = `
        <div class="card-pinned-banner" tabindex="0" aria-label="Pinned">
          <span style="width: 16px; height: 16px; display: inline-flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 32 32" height="16" width="16" fill="currentColor"><path d="M28.091 10.344 21.657 3.91c-1.77-1.77-4.753-1.286-5.872.953l-3.247 6.495a1 1 0 0 1-.568.498l-5.555 1.919a1.666 1.666 0 0 0-.634 2.754l4.139 4.139-5.919 5.919v1.414h1.414l5.919-5.919 4.139 4.139c.871.87 2.352.529 2.754-.634l1.919-5.555a1 1 0 0 1 .498-.568l6.495-3.247c2.239-1.119 2.723-4.103.953-5.872z"/></svg>
          </span>
          <span>Pinned</span>
        </div>
      `;
    }

    const canEdit = this.canEditCard(card);
    const cornerActionsHtml = `
      <div class="card-corner-actions" data-testid="surfacePostCornerActions">
        ${canEdit ? `
        <div class="card-edit-btn-wrapper">
          <button type="button" class="card-edit-btn" title="Edit" aria-label="Edit this post" data-testid="surfacePostEditButton">
            <span>Edit</span>
          </button>
        </div>
        <div class="card-actions-divider"></div>
        ` : ''}
        <button type="button" class="card-dots-btn" title="More post actions" aria-label="More post actions" data-testid="surfacePostMoreActionsButton">
          <svg viewBox="0 0 32 32" height="16" width="16" fill="currentColor"><path d="M16 10a3.143 3.143 0 1 1 0-6.286A3.143 3.143 0 0 1 16 10m0 9.143a3.143 3.143 0 1 1 0-6.286 3.143 3.143 0 0 1 0 6.286m-3.143 6a3.143 3.143 0 1 0 6.286 0 3.143 3.143 0 0 0-6.286 0"/></svg>
        </button>
      </div>
    `;

    let attachmentHtml = '';
    if (att) {
      if (att.type === 'micro-component') {
        attachmentHtml = `
          <div class="card-micro-component-wrap">
            ${renderMicroComponentInnerHtml(att.componentType, att.data, { compact: false })}
          </div>
        `;
      } else if (att.type === 'poll') {
        const votedOptions = JSON.parse(localStorage.getItem(`padles_voted_${card.id}`) || '[]');
        const totalVotes = att.totalVotes || 0;
        let optionsHtml = '';
        (att.options || []).forEach(opt => {
          const isVoted = votedOptions.includes(opt.id);
          const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
          optionsHtml += `
            <button type="button" class="card-poll-option-btn ${isVoted ? 'has-voted' : ''}" data-poll-card="${card.id}" data-opt-id="${opt.id}">
              <div class="card-poll-bar-fill" style="width: ${pct}%"></div>
              <span class="card-poll-option-text">${this.escapeHtml(opt.text)}</span>
              <span class="card-poll-option-pct">${pct}% (${opt.votes || 0})</span>
            </button>
          `;
        });
        attachmentHtml = `
          <div class="card-poll-container">
            <h4 class="card-poll-question">${this.escapeHtml(att.question || 'Poll')}</h4>
            <div class="card-poll-options">${optionsHtml}</div>
            <div class="card-poll-footer">${totalVotes} ${totalVotes === 1 ? 'vote' : 'votes'}${att.allowMultiple ? ' • Multiple choices allowed' : ''}</div>
          </div>
        `;
      } else if (att.type === 'padles') {
        attachmentHtml = `
          <button type="button" class="card-padles-board-link" data-padles-board-id="${this.escapeHtml(att.boardId || '')}">
            <div class="card-padles-board-icon" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="20" height="20" fill="currentColor"><path d="M5.333 4A2.667 2.667 0 0 0 2.667 6.667v18.666A2.667 2.667 0 0 0 5.333 28h21.334a2.667 2.667 0 0 0 2.666-2.667V6.667A2.667 2.667 0 0 0 26.667 4zm0 2.667h6.667V25.333H5.333zm9.334 0H26.667v8H14.667zm0 10.666H26.667v8H14.667z"/></svg>
            </div>
            <div class="card-padles-board-meta">
              <span class="card-padles-board-kicker">Padles Board</span>
              <strong class="card-padles-board-title">${this.escapeHtml(att.title || 'Open board')}</strong>
            </div>
            <span class="card-padles-board-arrow" aria-hidden="true">↗</span>
          </button>
        `;
      } else if (att.type === 'album' && Array.isArray(att.items) && att.items.length > 0) {
        const firstItem = att.items[0];
        attachmentHtml = `
          <div class="card-album-carousel" data-album-index="0">
            <img src="${this.escapeHtml(firstItem.url)}" class="card-album-img" alt="${this.escapeHtml(firstItem.title || 'Album photo')}" />
            ${att.items.length > 1 ? `
              <button type="button" class="card-album-nav prev" aria-label="Previous photo">&#8249;</button>
              <button type="button" class="card-album-nav next" aria-label="Next photo">&#8250;</button>
            ` : ''}
            <span class="card-album-counter">1 / ${att.items.length}</span>
          </div>
        `;
      } else if (att.type === 'youtube' && att.embedUrl) {
        const safeEmbed = this.sanitizeUrl(att.embedUrl);
        attachmentHtml = safeEmbed ? `
          <div class="card-youtube-embed">
            <iframe src="${safeEmbed}" title="${this.escapeHtml(att.title || 'YouTube video')}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
        ` : '';
      } else if (att.type === 'spotify' && att.embedUrl) {
        const safeEmbed = this.sanitizeUrl(att.embedUrl);
        attachmentHtml = safeEmbed ? `
          <div class="card-spotify-embed">
            <iframe src="${safeEmbed}" title="${this.escapeHtml(att.title || 'Spotify')}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
          </div>
        ` : '';
      } else if (att.type === 'ai-speech') {
        attachmentHtml = `
          <div class="card-speech-player">
            <button type="button" class="card-speech-play-btn" aria-label="Play AI speech">
              <span class="card-speech-play-icon">▶</span>
              <span class="card-speech-btn-label">Play speech</span>
            </button>
            <div class="card-speech-preview">${this.escapeHtml((att.text || '').slice(0, 140))}${(att.text || '').length > 140 ? '…' : ''}</div>
          </div>
        `;
      } else if (att.type === 'audio') {
        attachmentHtml = `
          <div class="card-audio-container">
            <audio src="${this.escapeHtml(att.url)}" controls preload="metadata"></audio>
          </div>
        `;
      } else if (att.type === 'location') {
        const embedUrl = att.embedUrl || (att.latitude && att.longitude ? `https://www.openstreetmap.org/export/embed.html?bbox=${att.longitude - 0.01}%2C${att.latitude - 0.01}%2C${att.longitude + 0.01}%2C${att.latitude + 0.01}&layer=mapnik&marker=${att.latitude}%2C${att.longitude}` : '');
        attachmentHtml = `
          <div class="card-location-container">
            ${embedUrl ? `<div class="card-location-map-wrap"><iframe src="${this.escapeHtml(embedUrl)}" loading="lazy"></iframe></div>` : ''}
            <div class="card-location-info">
              <span class="card-location-title">${this.escapeHtml(att.title || 'Location')}</span>
              ${att.mapUrl ? `<a href="${this.escapeHtml(att.mapUrl)}" target="_blank" rel="noopener noreferrer" class="card-location-link">Open Map ↗</a>` : ''}
            </div>
          </div>
        `;
      } else if (att.thumbnailUrl || att.url) {
        const mediaMeta = classifyMedia(att);
        const thumb = att.thumbnailUrl || att.url;
        if (att.category === 'iamascientist.info' || card.type === 'link') {
          attachmentHtml = `
            <div class="media-attachment-link">
              <img src="${this.escapeHtml(thumb)}" class="link-thumb" alt="${this.escapeHtml(att.caption || '')}" />
              <div class="youtube-badge">${this.escapeHtml(att.category || 'link')}</div>
            </div>
          `;
        } else if (['pdf', 'office', 'text', 'archive', 'file'].includes(mediaMeta.kind)) {
          const fileName = att.title || att.caption || 'Document';
          const sizeLabel = formatFileSize(att.size);
          attachmentHtml = `
            <div class="media-attachment-file-card">
              <div class="file-badge-pill" style="background: ${mediaMeta.badgeColor};">${this.escapeHtml(mediaMeta.label)}</div>
              <div class="file-card-meta">
                <div class="file-card-name" title="${this.escapeHtml(fileName)}">${this.escapeHtml(fileName)}</div>
                ${sizeLabel ? `<div class="file-card-size">${this.escapeHtml(sizeLabel)}</div>` : ''}
              </div>
            </div>
          `;
        } else if (mediaMeta.kind === 'video' || att.provider === 'YouTube' || att.category === 'Video Recording' || att.category === 'Screen Recording') {
          attachmentHtml = `
            <div class="media-attachment-video">
              <img src="${this.escapeHtml(thumb)}" class="video-thumb" alt="${this.escapeHtml(att.caption || '')}" />
              <div class="play-overlay-btn" title="Play">
                <svg viewBox="0 0 32 32" height="16" width="16" fill="currentColor"><path d="M7 23.54V8.46c0-2.017 2.152-3.304 3.929-2.349l14.033 7.54c1.873 1.006 1.873 3.692 0 4.698l-14.033 7.54C9.152 26.844 7 25.557 7 23.54"/></svg>
              </div>
              <div class="youtube-badge">${this.escapeHtml(att.provider || att.category || 'Video')}</div>
            </div>
          `;
        } else {
          attachmentHtml = `
            <div class="media-attachment-image">
              <img src="${this.escapeHtml(thumb)}" class="link-thumb" style="width: 100%; max-height: 280px; object-fit: cover; border-radius: 8px;" alt="${this.escapeHtml(att.caption || '')}" />
            </div>
          `;
        }
      }
    }

    let captionHtml = !isMicro && card.attachment && card.attachment.caption ? `<p class="card-caption">${this.escapeHtml(card.attachment.caption)}</p>` : '';

    let subjectText = card.subject || card.title || '';
    let subjectHtml = !isMicro && subjectText ? `<h3 class="card-title">${this.escapeHtml(subjectText)}</h3>` : '';

    let bodyHtml = '';
    if (!isMicro && card.body) {
      bodyHtml = `<div class="card-text-content">${this.renderRichText(card.body)}</div>`;
    } else if (!isMicro && card.content) {
      bodyHtml = `
        <div class="card-text-content">
          ${card.content.intro ? `<p>${this.escapeHtml(card.content.intro)}</p>` : ''}
          ${card.content.body ? this.renderRichText(card.content.body) : ''}
          ${card.content.bullets ? `
            <ul>
              ${card.content.bullets.map(b => `<li>${this.escapeHtml(b)}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `;
    }

    let customFieldsHtml = '';
    if (card.customFieldValues && Object.keys(card.customFieldValues).length > 0) {
      let cfChipsHtml = '';
      for (const [cfId, val] of Object.entries(card.customFieldValues)) {
        if (cfId.startsWith('_') || (val && typeof val === 'object')) continue;
        if (val !== undefined && val !== null && val !== '') {
          const fieldDef = (this.state.customFields || []).find(f => f.id === cfId);
          const fieldName = fieldDef ? fieldDef.name : 'Field';
          let displayVal = val;
          if (fieldDef && fieldDef.type === 'rating') {
            const num = Math.min(10, Math.max(1, parseInt(val, 10) || 0));
            displayVal = '★'.repeat(num);
          }
          cfChipsHtml += `<span class="card-cf-chip"><strong>${this.escapeHtml(fieldName)}:</strong> ${this.escapeHtml(String(displayVal))}</span>`;
        }
      }
      if (cfChipsHtml) {
        customFieldsHtml = `<div class="card-custom-fields-box">${cfChipsHtml}</div>`;
      }
    }

    // Render post emoji reactions pills + Add reaction button
    const emojiReactions = card.emojiReactions || {};
    let reactionPillsHtml = '';
    const emojiEntries = Object.entries(emojiReactions);

    emojiEntries.forEach(([emoji, info]) => {
      if (info && info.count > 0) {
        const hex = emoji.codePointAt(0).toString(16);
        reactionPillsHtml += `
          <button type="button" class="reaction-pill ${info.userReacted ? 'is-reacted' : ''}" data-emoji="${this.escapeHtml(emoji)}" data-testid="surfacePostReactionEmojiAccumulatedReactionsButton-${hex}" aria-label="Reaction ${emoji} count ${info.count}">
            <span class="reaction-pill-emoji">${emoji}</span>
            <span class="reaction-pill-count">${info.count}</span>
          </button>
        `;
      }
    });

    // If card.reactions > 0 but emojiReactions is empty (legacy data)
    if (emojiEntries.length === 0 && card.reactions > 0) {
      reactionPillsHtml += `
        <button type="button" class="reaction-pill ${card.hasReacted ? 'is-reacted' : ''}" data-emoji="❤️" data-testid="surfacePostReactionEmojiAccumulatedReactionsButton-2764" aria-label="Reaction ❤️ count ${card.reactions}">
          <span class="reaction-pill-emoji">❤️</span>
          <span class="reaction-pill-count">${card.reactions}</span>
        </button>
      `;
    }

    const addReactionSvg = `
      <svg viewBox="0 0 24 24" height="18" width="18" fill="currentColor">
        <path d="M11.168 3c0.657 0 1.299 0.064 1.92 0.188-0.171 0.455-0.287 0.937-0.342 1.437-0.511-0.098-1.038-0.151-1.578-0.151-4.616 0-8.359 3.743-8.359 8.359s3.743 8.358 8.359 8.358c4.616 0 8.358-3.742 8.358-8.358 0-0.54-0.053-1.068-0.151-1.579 0.5-0.055 0.982-0.172 1.437-0.342 0.123 0.622 0.189 1.264 0.189 1.922-0 5.431-4.403 9.833-9.833 9.833s-9.833-4.402-9.833-9.833c0-5.431 4.402-9.833 9.833-9.833z"/>
        <path d="M6.654 15.447c0.32-0.252 0.783-0.196 1.035 0.124 0.835 1.059 2.105 1.689 3.479 1.689 1.373-0 2.64-0.628 3.475-1.685 0.252-0.32 0.717-0.375 1.037-0.122s0.373 0.717 0.121 1.036c-1.112 1.407-2.804 2.246-4.633 2.246-1.831 0-3.525-0.841-4.637-2.251-0.252-0.32-0.197-0.784 0.122-1.036z"/>
        <path d="M8.219 9.638c0.678 0 1.228 0.551 1.228 1.229s-0.55 1.228-1.228 1.228-1.228-0.55-1.228-1.228c0-0.678 0.549-1.229 1.228-1.229z"/>
        <path d="M14.119 9.638c0.26 0 0.501 0.081 0.699 0.219 0.050 0.043 0.101 0.085 0.152 0.126 0.232 0.223 0.376 0.537 0.376 0.884-0 0.678-0.55 1.228-1.228 1.228s-1.229-0.55-1.229-1.228c0-0.678 0.551-1.229 1.229-1.229z"/>
        <path d="M19.163 7.111c0.61 0.85 1.089 1.8 1.404 2.823-0.452 0.181-0.936 0.298-1.441 0.34-0.155-0.481-0.351-0.944-0.586-1.383 0.026 0.010 0.051 0.023 0.078 0.029l0.092 0.009c0.251-0 0.453-0.204 0.453-0.454v-1.363z"/>
        <path d="M17.981 5.746c0.093 0.090 0.185 0.18 0.275 0.273v2.383c-0.673-1.074-1.583-1.983-2.658-2.656h2.383z"/>
        <path d="M14.067 3.434c1.023 0.315 1.972 0.795 2.823 1.405h-1.362l-0.091 0.008c-0.207 0.042-0.363 0.226-0.363 0.445 0 0.059 0.011 0.115 0.031 0.167-0.437-0.234-0.898-0.429-1.378-0.583 0.042-0.506 0.159-0.99 0.34-1.441z"/>
        <path d="M18.667 0.333c-2.761 0-5 2.239-5 5s2.239 5 5 5c2.761 0 5-2.239 5-5s-2.239-5-5-5zM18.667 1.697c0.251 0 0.455 0.204 0.455 0.455v2.727h2.727c0.251 0 0.454 0.204 0.454 0.455s-0.204 0.455-0.454 0.455h-2.727v2.727c0 0.251-0.204 0.455-0.455 0.455s-0.455-0.204-0.455-0.455v-2.727h-2.727c-0.251 0-0.455-0.204-0.455-0.455s0.204-0.455 0.455-0.455h2.727v-2.727c0-0.251 0.204-0.455 0.455-0.455z"/>
      </svg>
    `;

    const hideBottomReactions = isMicro && (att?.componentType === 'divider' || (att?.componentType === 'text-block' && att?.data?.tone === 'auto'));
    const bottomBarHtml = hideBottomReactions ? '' : `
      <div class="card-bottom-bar">
        <div class="card-reactions-group" data-testid="surfacePostReactionEmoji">
          ${reactionPillsHtml}
          <button type="button" class="reaction-btn reaction-add-btn" title="Add reaction" aria-label="Add reaction" data-testid="surfacePostReactionEmojiAddReactionButton">
            ${addReactionSvg}
          </button>
        </div>
      </div>
    `;

    el.innerHTML = `
      ${pinnedHtml}
      <div class="card-inner-surface">
        ${cornerActionsHtml}
        ${attachmentHtml}
        ${captionHtml}
        ${subjectHtml}
        ${bodyHtml}
        ${customFieldsHtml}
        ${bottomBarHtml}
      </div>
    `;

    // Corner Edit and 3-dots actions
    const editBtn = el.querySelector('.card-edit-btn');
    if (editBtn) {
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.editPost(card.id);
      });
    }

    const dotsBtn = el.querySelector('.card-dots-btn');
    if (dotsBtn) {
      dotsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openCardContextMenu(card, dotsBtn);
      });
    }

    // Reaction pill clicks (toggles specific emoji reaction)
    el.querySelectorAll('.reaction-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        const emoji = pill.dataset.emoji;
        if (emoji) this.toggleCardEmojiReaction(card.id, emoji);
      });
    });

    // Add reaction button click (opens 336px x 377px authentic Padlet emoji picker)
    const addReactBtn = el.querySelector('.reaction-add-btn');
    if (addReactBtn) {
      addReactBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openEmojiPicker(addReactBtn, card.id);
      });
    }

    // Poll option voting clicks
    el.querySelectorAll('.card-poll-option-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cardId = btn.dataset.pollCard;
        const optId = btn.dataset.optId;
        if (cardId && optId) {
          this.voteOnPoll(cardId, optId);
        }
      });
    });

    // Clicking attachment preview opens expanded theater view
    const mediaAttachment = el.querySelector('.media-attachment-image, .media-attachment-video, .media-attachment-link, .media-attachment-file-card');
    if (mediaAttachment) {
      mediaAttachment.style.cursor = 'pointer';
      mediaAttachment.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openCardDetailModal(card.id);
      });
    }

    // Padles Board Linker click -> open linked board
    const boardLinkBtn = el.querySelector('.card-padles-board-link');
    if (boardLinkBtn && att?.boardId) {
      boardLinkBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openBoard(att.boardId);
      });
    }

    // Photo Album Carousel navigation
    const albumEl = el.querySelector('.card-album-carousel');
    if (albumEl && att?.items?.length > 0) {
      const albumImg = albumEl.querySelector('.card-album-img');
      const albumCounter = albumEl.querySelector('.card-album-counter');
      const setAlbumSlide = (nextIdx) => {
        const total = att.items.length;
        const wrapped = ((nextIdx % total) + total) % total;
        albumEl.dataset.albumIndex = String(wrapped);
        if (albumImg) {
          albumImg.src = att.items[wrapped].url;
          albumImg.alt = att.items[wrapped].title || 'Album photo';
        }
        if (albumCounter) albumCounter.textContent = `${wrapped + 1} / ${total}`;
      };
      albumEl.querySelector('.card-album-nav.prev')?.addEventListener('click', (e) => {
        e.stopPropagation();
        setAlbumSlide((Number(albumEl.dataset.albumIndex) || 0) - 1);
      });
      albumEl.querySelector('.card-album-nav.next')?.addEventListener('click', (e) => {
        e.stopPropagation();
        setAlbumSlide((Number(albumEl.dataset.albumIndex) || 0) + 1);
      });
      albumImg?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openCardDetailModal(card.id);
      });
    }

    // AI Speech inline synthesis playback
    const speechPlayBtn = el.querySelector('.card-speech-play-btn');
    if (speechPlayBtn && att?.type === 'ai-speech') {
      speechPlayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleSpeechPlayback(att, speechPlayBtn);
      });
    }

    // Right-clicking a card opens post actions context menu at cursor position (exact live Padlet parity)
    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.openCardContextMenu(card, el, e);
    });

    // Drag start
    el.addEventListener('dragstart', (e) => {
      this.draggedCard = card;
      this.dragSourceSectionId = sectionId;
      el.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', card.id);
    });

    el.addEventListener('dragend', () => {
      el.classList.remove('is-dragging');
      document.querySelectorAll('.padlet-card.is-drop-target').forEach(c => c.classList.remove('is-drop-target'));
      this.draggedCard = null;
      this.dragSourceSectionId = null;
    });

    el.addEventListener('dragover', (e) => {
      if (!this.isUserLoggedIn() || !this.draggedCard || this.draggedCard.id === card.id) return;
      e.preventDefault();
      e.stopPropagation();
      e.dataTransfer.dropEffect = 'move';
      el.classList.add('is-drop-target');
    });

    el.addEventListener('dragleave', () => {
      el.classList.remove('is-drop-target');
    });

    el.addEventListener('drop', (e) => {
      if (!this.isUserLoggedIn() || !this.draggedCard || this.draggedCard.id === card.id) return;
      e.preventDefault();
      e.stopPropagation();
      el.classList.remove('is-drop-target');

      const sourceSection = this.state.sections.find(s => s.id === this.dragSourceSectionId);
      const targetSection = this.state.sections.find(s => s.id === sectionId);
      if (!sourceSection || !targetSection) return;

      const movedCard = this.draggedCard;
      const srcIdx = sourceSection.cards.findIndex(c => c.id === movedCard.id);
      const tgtIdxBefore = targetSection.cards.findIndex(c => c.id === card.id);
      if (srcIdx === -1 || tgtIdxBefore === -1) return;

      sourceSection.cards.splice(srcIdx, 1);
      let insertIdx = targetSection.cards.findIndex(c => c.id === card.id);
      if (sourceSection.id === targetSection.id && srcIdx < tgtIdxBefore) {
        insertIdx += 1;
      }
      if (insertIdx < 0) insertIdx = targetSection.cards.length;
      targetSection.cards.splice(insertIdx, 0, movedCard);

      this.saveState();
      this.renderBoard();

      if (this.backend && this.backend.isConnected) {
        this.backend.reorderPost(movedCard.id, targetSection.id, (insertIdx + 1) * 1000.0);
      }
    });

    return el;
  }

  setupDropZone(stackEl, targetSectionId) {
    stackEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
    });

    stackEl.addEventListener('drop', (e) => {
      e.preventDefault();
      if (!this.isUserLoggedIn()) return;
      if (!this.draggedCard) return;

      const sourceSection = this.state.sections.find(s => s.id === this.dragSourceSectionId);
      const targetSection = this.state.sections.find(s => s.id === targetSectionId);

      if (!sourceSection || !targetSection) return;

      const movedCard = this.draggedCard;
      sourceSection.cards = sourceSection.cards.filter(c => c.id !== movedCard.id);
      targetSection.cards.push(movedCard);

      this.saveState();
      this.renderBoard();
      this.showToast(`Moved to ${targetSection.title}`);

      if (this.backend && this.backend.isConnected) {
        this.backend.reorderPost(movedCard.id, targetSectionId, 1000.0);
      }
    });
  }

  /* ========================================================================
     Padles-Authentic Multiple Drafts & Composer Management
     ======================================================================== */

  openComposer(targetSectionId = null) {
    if (!this.requireAuth('create a post')) return;
    this.createNewDraft(targetSectionId);
  }

  createNewDraft(targetSectionId = null) {
    if (!this.state.drafts) this.state.drafts = [];

    // If we were editing a card, cancel edit mode
    if (this.editingCardId) {
      this.cancelEditPost();
    }

    // If there's an active draft open, sync its state first
    if (this.activeDraftId) {
      this.syncActiveDraftFromInputs();
    }

    const secId = targetSectionId || this.state.sections[0]?.id;
    const maxNum = this.state.drafts.reduce((max, d) => Math.max(max, d.draftNumber || 0), 0);
    const newDraft = {
      id: 'draft-' + Date.now(),
      draftNumber: maxNum + 1,
      title: '',
      body: '',
      color: 'white',
      sectionId: secId,
      attachment: null
    };

    // Appended to the end of drafts array (chronological order)
    this.state.drafts.push(newDraft);
    this.activeDraftId = newDraft.id;
    this.editingCardId = null;
    const isAuthed = this.isUserLoggedIn();
    this.publishBtn.textContent = isAuthed ? 'Publish' : 'Submit';
    if (this.titleInput) this.titleInput.placeholder = isAuthed ? 'Subject' : 'Your name';
    this.publishBtn.classList.remove('is-update');
    this.saveState();
    this.openDraftInComposer(newDraft);
  }

  openDraftInComposer(draft) {
    this.activeDraftId = draft.id;
    this.editingCardId = null;
    this.titleInput.value = draft.title || '';
    this.setComposerBodyHtml(draft.body || '');
    this.composerState.selectedColor = draft.color || 'white';
    this.composerState.selectedSectionId = draft.sectionId || this.state.sections[0]?.id;
    this.composerState.attachment = draft.attachment || null;

    const isAuthed = this.isUserLoggedIn();
    this.publishBtn.textContent = isAuthed ? 'Publish' : 'Submit';
    if (this.titleInput) this.titleInput.placeholder = isAuthed ? 'Subject' : 'Your name';
    this.publishBtn.classList.remove('is-update');
    this.updateColorPickerUI();
    this.updateSectionSelectorUI();
    this.updateAttachmentPreviewUI();
    this.updatePublishButtonState();
    this.renderComposerCustomFields(draft);

    this.renderDraftsDock();
    this.titleInput.focus();
  }

  /* ========================================================================
     Edit Existing Post in Composer ("Update" Workflow)
     ======================================================================== */

  editPost(cardId) {
    const data = this.findCardAndSection(cardId);
    if (!data) return;
    const { card, section } = data;

    if (card.attachment && card.attachment.type === 'micro-component') {
      this.openMicroComponentModal({
        mode: 'edit-card',
        cardId: card.id,
        sectionId: section.id,
        componentType: card.attachment.componentType,
        data: card.attachment.data,
        fullWidth: card.attachment.fullWidth !== false
      });
      return;
    }

    this.editingCardId = card.id;

    this.titleInput.value = card.title || '';
    if (card.content) {
      let bodyText = card.content.body || '';
      if (card.content.intro) bodyText = card.content.intro + '\n\n' + bodyText;
      this.setComposerBodyHtml(bodyText.trim());
    } else if (card.body) {
      this.setComposerBodyHtml(card.body);
    } else if (card.attachment && card.attachment.caption) {
      this.setComposerBodyHtml(card.attachment.caption);
    } else {
      this.setComposerBodyHtml('');
    }

    this.composerState.selectedColor = card.color || 'white';
    this.composerState.selectedSectionId = section.id;
    this.composerState.attachment = card.attachment || null;

    this.updateColorPickerUI();
    this.updateSectionSelectorUI();
    this.updateAttachmentPreviewUI();

    // Set button to Update mode with Padlet hot-pink #ff1f6d
    this.publishBtn.textContent = 'Update';
    this.publishBtn.title = 'Update post';
    this.publishBtn.setAttribute('aria-label', 'Update post');
    this.publishBtn.disabled = false;
    this.publishBtn.classList.add('is-active', 'is-update');

    this.renderComposerCustomFields(card);

    // Apply authentic dark edit mode styling to composerCard
    this.composerCard.className = 'composer-card is-editing-mode';

    // Mount composer card into centered edit overlay (Padlet Authentic Centered Modal)
    if (this.editPostModalOverlay) {
      this.editPostModalOverlay.appendChild(this.composerCard);
      this.editPostModalOverlay.hidden = false;
    } else if (this.composerCardWrapper) {
      this.composerCardWrapper.hidden = false;
      this.composerCardWrapper.appendChild(this.composerCard);
    }
    this.composerCard.hidden = false;

    this.adjustBodyTextareaHeight();
    this.bodyInput.focus();
    this.showToast(`Editing "${card.title || 'post'}"`);
  }

  adjustBodyTextareaHeight() {
    if (!this.bodyInput || this.bodyInput.isContentEditable) return;
    this.bodyInput.style.height = 'auto';
    const newHeight = Math.max(38, this.bodyInput.scrollHeight);
    this.bodyInput.style.height = `${newHeight}px`;
  }

  cancelEditPost() {
    this.editingCardId = null;
    this.publishBtn.textContent = 'Publish';
    this.publishBtn.classList.remove('is-update');
    this.composerCard.className = 'composer-card';
    this.composerCard.hidden = true;

    // Return composer card to bottom drafts wrapper
    if (this.composerCardWrapper) {
      this.composerCardWrapper.appendChild(this.composerCard);
      this.composerCardWrapper.hidden = true;
    }
    if (this.editPostModalOverlay) {
      this.editPostModalOverlay.hidden = true;
    }

    // Reset composer inputs
    this.titleInput.value = '';
    this.setComposerBodyHtml('');
    this.composerState.attachment = null;
    this.updateAttachmentPreviewUI();
  }

  async saveEditedCard() {
    const data = this.findCardAndSection(this.editingCardId);
    if (!data) return;
    const { card, section: oldSection } = data;

    const newTitle = this.titleInput.value.trim();
    const newBody = this.getComposerBodyHtml();
    const targetSectionId = this.composerState.selectedSectionId || oldSection.id;
    const newColor = this.composerState.selectedColor || 'white';

    card.title = newTitle;
    card.color = newColor;

    if (this.composerState.attachment) {
      card.type = this.composerState.attachment.type;
      card.attachment = this.composerState.attachment;
      if (newBody) card.attachment.caption = newBody;
    } else {
      card.type = 'text';
      card.attachment = null;
      card.content = {
        body: newBody
      };
    }

    if (!card.customFieldValues) card.customFieldValues = {};
    if (this.composerCustomFieldsArea) {
      this.composerCustomFieldsArea.querySelectorAll('[data-cf-id]').forEach(input => {
        card.customFieldValues[input.dataset.cfId] = input.value;
      });
    }

    // Move to new section if changed
    if (targetSectionId !== oldSection.id) {
      oldSection.cards = oldSection.cards.filter(c => c.id !== card.id);
      const targetSec = this.state.sections.find(s => s.id === targetSectionId);
      if (targetSec) {
        targetSec.cards.push(card);
      }
    }

    const savedCardId = this.editingCardId;
    this.editingCardId = null;

    // Clean up UI & return composer card to dock
    this.publishBtn.textContent = 'Publish';
    this.publishBtn.classList.remove('is-update');
    this.composerCard.className = 'composer-card';
    this.composerCard.hidden = true;
    if (this.composerCardWrapper) {
      this.composerCardWrapper.appendChild(this.composerCard);
      this.composerCardWrapper.hidden = true;
    }
    if (this.editPostModalOverlay) {
      this.editPostModalOverlay.hidden = true;
    }

    this.saveState();
    this.renderBoard();
    this.showToast('Post updated!');

    // Sync to backend / Supabase
    if (this.backend && this.backend.isConnected) {
      try {
        await this.backend.updatePost(card, targetSectionId);
      } catch (err) {
        console.warn('Backend update failed:', err);
      }
    }
  }

  syncActiveDraftFromInputs() {
    if (!this.activeDraftId) return;
    const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
    if (!draft) return;

    draft.title = this.titleInput.value.trim();
    draft.body = this.getComposerBodyHtml();
    draft.color = this.composerState.selectedColor;
    draft.sectionId = this.composerState.selectedSectionId;
    draft.attachment = this.composerState.attachment;

    if (!draft.customFieldValues) draft.customFieldValues = {};
    if (this.composerCustomFieldsArea) {
      this.composerCustomFieldsArea.querySelectorAll('[data-cf-id]').forEach(input => {
        draft.customFieldValues[input.dataset.cfId] = input.value;
      });
    }
  }

  minimizeActiveDraft() {
    if (this.editingCardId) {
      this.cancelEditPost();
      return;
    }
    if (!this.activeDraftId) return;

    this.syncActiveDraftFromInputs();
    this.activeDraftId = null;
    this.colorPaletteDropdown.hidden = true;
    this.saveState();
    this.renderDraftsDock();
    this.showToast('Draft minimized to bottom dock');
  }

  closeActiveDraft() {
    if (this.editingCardId) {
      this.cancelEditPost();
      return;
    }
    if (this.activeDraftId) {
      this.discardDraft(this.activeDraftId);
    }
  }

  closeComposer() {
    if (this.editingCardId) {
      this.cancelEditPost();
      return;
    }
    this.minimizeActiveDraft();
  }

  activateDraft(draftId) {
    if (this.editingCardId) {
      this.cancelEditPost();
    }
    if (this.activeDraftId === draftId) return;

    if (this.activeDraftId) {
      this.syncActiveDraftFromInputs();
    }

    const target = this.state.drafts.find(d => d.id === draftId);
    if (!target) return;

    this.openDraftInComposer(target);
  }

  discardDraft(draftId, e) {
    if (e) e.stopPropagation();
    const idx = this.state.drafts.findIndex(d => d.id === draftId);
    if (idx === -1) return;
    const discarded = this.state.drafts[idx];
    this.lastDiscardedDraft = { draft: { ...discarded }, index: idx };

    this.state.drafts = this.state.drafts.filter(d => d.id !== draftId);
    if (this.activeDraftId === draftId) {
      this.activeDraftId = null;
    }
    this.colorPaletteDropdown.hidden = true;
    this.saveState();
    this.renderDraftsDock();
    this.showDraftUndoToast();
  }

  showDraftUndoToast() {
    if (!this.draftUndoToast) return;
    this.draftUndoToast.hidden = false;
    clearTimeout(this.draftUndoTimeout);
    this.draftUndoTimeout = setTimeout(() => {
      if (this.draftUndoToast) this.draftUndoToast.hidden = true;
      this.lastDiscardedDraft = null;
    }, 10000);
  }

  undoDiscardDraft() {
    if (!this.lastDiscardedDraft) return;
    const { draft, index } = this.lastDiscardedDraft;
    const insertIdx = Math.min(index, this.state.drafts.length);
    this.state.drafts.splice(insertIdx, 0, draft);
    this.lastDiscardedDraft = null;
    if (this.draftUndoToast) this.draftUndoToast.hidden = true;
    clearTimeout(this.draftUndoTimeout);
    this.saveState();
    this.renderDraftsDock();
    this.showToast('Draft restored!');
  }

  toggleComposerExpanded() {
    this.composerCard.classList.toggle('is-expanded');
    const isExp = this.composerCard.classList.contains('is-expanded');
    this.expandModalBtn.title = isExp ? 'Dock post' : 'Expand post';
    this.expandModalBtn.setAttribute('aria-label', isExp ? 'Dock post' : 'Expand post');

    const svg = document.getElementById('expandModalSvg');
    if (svg) {
      if (isExp) {
        svg.innerHTML = '<path d="M26.279 28h.006c.391.002.784-.126 1.099-.385.36-.28.593-.689.595-1.141q.019-.18 0-.361l.02-14.571c0-.809-.779-1.56-1.704-1.541-.926 0-1.705.731-1.705 1.54l-.007 10.65L6.882 4.478c-.625-.625-1.756-.655-2.395.015-.655.655-.64 1.77-.015 2.395l9.12 9.105 8.593 8.604-12.195-.015c-.884 0-1.704.778-1.683 1.704 0 .926.799 1.705 1.682 1.705l16.289.01z"/>';
      } else {
        svg.innerHTML = '<path d="M5.721 4h-.006a1.72 1.72 0 0 0-1.099.385c-.36.28-.593.689-.595 1.141q-.02.18 0 .361l-.02 14.571c0 .809.779 1.56 1.704 1.541.926 0 1.705-.731 1.705-1.54l.007-10.65 17.701 17.713c.625.625 1.756.655 2.395-.015.655-.655.64-1.77.015-2.395l-9.12-9.105-8.593-8.604 12.195.015c.884 0 1.704-.778 1.683-1.704 0-.926-.799-1.705-1.682-1.705l-16.289-.01z"/>';
      }
    }

    const activeSlot = this.dockedTabsTrack?.querySelector('.dock-slot-item.is-active-slot');
    if (activeSlot) {
      activeSlot.classList.toggle('is-expanded', isExp);
    }
  }

  /**
   * Slot-based in-place draft rendering:
   * Keeps chronological order of drafts fixed.
   * When opening Draft 3 out of 5, Draft 1 and Draft 2 stay on the left,
   * Draft 3 expands in-place into the active composer, and Draft 4 and 5 stay on the right.
   * Zero tab reordering!
   */
  renderDraftsDock() {
    if (!this.dockedTabsTrack) return;
    this.dockedTabsTrack.innerHTML = '';

    const totalDrafts = this.state.drafts.length;
    if (this.dockBulkActionWrapper) {
      this.dockBulkActionWrapper.hidden = totalDrafts < 2;
    }

    if (totalDrafts === 0) {
      if (this.composerCardWrapper) {
        this.composerCardWrapper.hidden = true;
        this.composerCardWrapper.appendChild(this.composerCard);
      }
      return;
    }

    // Render every draft strictly in array order
    this.state.drafts.forEach((draft, idx) => {
      const slot = document.createElement('div');
      slot.className = 'dock-slot-item';
      slot.dataset.draftId = draft.id;
      slot.dataset.slotIndex = idx;

      if (draft.id === this.activeDraftId) {
        // ACTIVE DRAFT: Mount the composer card inside this exact slot!
        slot.classList.add('is-active-slot');
        if (this.composerCard.classList.contains('is-expanded')) {
          slot.classList.add('is-expanded');
        }

        // Mount composer card inside this slot
        slot.appendChild(this.composerCard);
        this.composerCard.hidden = false;

        // Smooth pop-in animation
        this.composerCard.classList.remove('composer-pop-in');
        void this.composerCard.offsetWidth;
        this.composerCard.classList.add('composer-pop-in');
      } else {
        // INACTIVE DRAFT: Render minimized tab button
        const tab = document.createElement('button');
        tab.className = 'dock-tab-btn';
        const labelText = draft.title ? draft.title : `Draft ${draft.draftNumber}`;
        tab.title = labelText;
        tab.setAttribute('data-testid', 'composerModalMinimizedButton');
        tab.innerHTML = `
          <span class="dock-tab-title">${this.escapeHtml(labelText)}</span>
          <span class="dock-tab-close-btn" title="Discard ${this.escapeHtml(labelText)}">&times;</span>
        `;

        tab.querySelector('.dock-tab-close-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          this.discardDraft(draft.id, e);
        });

        tab.addEventListener('click', () => {
          this.activateDraft(draft.id);
        });

        slot.appendChild(tab);
      }

      this.dockedTabsTrack.appendChild(slot);
    });

    // If no draft is active, keep composerCard parked inside composerCardWrapper (hidden)
    if (!this.activeDraftId && this.composerCardWrapper) {
      this.composerCardWrapper.hidden = true;
      this.composerCardWrapper.appendChild(this.composerCard);
    }
  }

  publishActiveDraft() {
    if (!this.requireAuth('publish a post')) return;
    if (this.editingCardId) {
      this.saveEditedCard();
      return;
    }
    if (!this.state.drafts) this.state.drafts = [];
    this.syncActiveDraftFromInputs();
    const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
    if (!draft) return;

    const title = draft.title;
    const body = draft.body;
    const section = this.state.sections.find(s => s.id === draft.sectionId) || this.state.sections[0];

    const authUserId = this.backend?.getValidAuthUserId ? this.backend.getValidAuthUserId() : null;
    const authorName = this.backend?.currentUser?.name || 'Anonymous';

    const newCard = {
      id: 'card-' + Date.now(),
      title: title || (draft.attachment ? draft.attachment.title : 'Note'),
      body: body || '',
      authorId: authUserId,
      authorName: authorName,
      pinned: false,
      color: draft.color || 'cyan',
      reactions: 0,
      hasReacted: false
    };

    if (draft.attachment) {
      newCard.type = draft.attachment.type;
      newCard.attachment = draft.attachment;
    } else {
      newCard.type = 'text';
      newCard.content = {
        body: body || 'Reflection entry'
      };
    }

    if (draft.customFieldValues && Object.keys(draft.customFieldValues).length > 0) {
      newCard.customFieldValues = { ...draft.customFieldValues };
    }

    section.cards.push(newCard);

    // Remove draft from drafts list
    this.state.drafts = this.state.drafts.filter(d => d.id !== draft.id);
    this.activeDraftId = null;
    this.colorPaletteDropdown.hidden = true;

    this.saveState();
    this.renderBoard();
    this.renderDraftsDock();
    this.showToast(`Post published to ${section.title}!`);

    if (this.backend && this.backend.isConnected) {
      this.backend.createPost(newCard, section.id);
    }
  }

  publishAllDrafts() {
    this.syncActiveDraftFromInputs();
    if (this.state.drafts.length === 0) return;

    let publishedCount = 0;
    this.state.drafts.forEach((draft, idx) => {
      const section = this.state.sections.find(s => s.id === draft.sectionId) || this.state.sections[0];
      const newCard = {
        id: 'card-' + Date.now() + '-' + idx,
        title: draft.title || (draft.attachment ? draft.attachment.title : `Draft Note ${draft.draftNumber}`),
        authorId: this.backend?.getValidAuthUserId ? this.backend.getValidAuthUserId() : null,
        authorName: this.backend?.currentUser?.name || 'Anonymous',
        pinned: false,
        color: draft.color || 'cyan',
        reactions: 0,
        hasReacted: false
      };

      if (draft.attachment) {
        newCard.type = draft.attachment.type;
        newCard.attachment = draft.attachment;
      } else {
        newCard.type = 'text';
        newCard.content = {
          body: draft.body || 'Audio reflection notes'
        };
      }

      section.cards.push(newCard);
      publishedCount++;

      if (this.backend && this.backend.isConnected) {
        this.backend.createPost(newCard, section.id);
      }
    });

    this.state.drafts = [];
    this.activeDraftId = null;
    this.postModal.hidden = true;
    this.postModal.classList.remove('is-open');
    this.draftsBulkMenu.hidden = true;

    this.saveState();
    this.renderBoard();
    this.renderDraftsDock();
    this.showToast(`Published all ${publishedCount} drafts!`);
  }

  deleteAllDrafts() {
    const count = this.state.drafts.length;
    this.state.drafts = [];
    this.activeDraftId = null;
    this.postModal.hidden = true;
    this.postModal.classList.remove('is-open');
    this.draftsBulkMenu.hidden = true;

    this.saveState();
    this.renderDraftsDock();
    this.showToast(`Deleted ${count} drafts`);
  }

  updatePublishButtonState() {
    const hasContent = this.titleInput.value.trim().length > 0 ||
      this.getComposerBodyHtml().length > 0 ||
      this.composerState.attachment !== null;

    this.publishBtn.disabled = !hasContent;
    this.publishBtn.classList.toggle('is-active', hasContent);
    if (this.editingCardId) {
      this.publishBtn.textContent = 'Update';
      this.publishBtn.title = 'Update post';
      this.publishBtn.setAttribute('aria-label', 'Update post');
      this.publishBtn.classList.add('is-update');
    } else {
      const isAuthed = this.isUserLoggedIn();
      this.publishBtn.textContent = isAuthed ? 'Publish' : 'Submit';
      this.publishBtn.title = isAuthed ? 'Publish post' : 'Submit post';
      this.publishBtn.setAttribute('aria-label', isAuthed ? 'Publish post' : 'Submit post');
      this.publishBtn.classList.remove('is-update');
    }
  }

  getPalette(colorId) {
    if (colorId === 'cyan') colorId = 'blue';
    if (colorId === 'pink') colorId = 'red';
    return PALETTES.find(p => p.id === colorId) || PALETTES[0];
  }

  /* ========================================================================
     Color Popover (Picture 2: Pastel Colors List with Radio Indicator)
     ======================================================================== */

  renderColorPopover() {
    if (!this.colorOptionsList) return;
    this.colorOptionsList.innerHTML = '';

    PALETTES.forEach(pal => {
      const isSelected = this.composerState.selectedColor === pal.id;
      const row = document.createElement('div');
      row.className = `color-option-row ${isSelected ? 'is-selected' : ''}`;
      row.innerHTML = `
        <div class="color-option-left">
          <span class="color-swatch-circle" style="background-color: ${pal.dot};"></span>
          <span class="color-option-name">${this.escapeHtml(pal.name)}</span>
        </div>
        <div class="color-radio-ring"></div>
      `;

      row.addEventListener('click', (e) => {
        e.stopPropagation();
        this.composerState.selectedColor = pal.id;
        if (this.editingCardId) {
          this.composerCard.className = `composer-card is-editing-mode palette-${pal.id}`;
        } else {
          this.syncActiveDraftFromInputs();
        }
        this.updateColorPickerUI();
        this.closeAllPopovers();
        this.showToast(`Color set to ${pal.name}`);
      });

      this.colorOptionsList.appendChild(row);
    });
  }

  toggleColorPopover(e) {
    if (e) e.stopPropagation();
    const isHidden = !this.colorSelectPopover || this.colorSelectPopover.hidden;
    this.closeAllPopovers();
    if (isHidden && this.colorSelectPopover) {
      this.renderColorPopover();
      this.colorSelectPopover.hidden = false;
    }
  }

  initPaletteSwatches() {
    // Header palette icon syncs with color popover
  }

  updateColorPickerUI() {
    const pal = this.getPalette(this.composerState.selectedColor);
    if (this.currentColorDot) this.currentColorDot.style.backgroundColor = pal.dot;
    if (this.currentColorLabel) this.currentColorLabel.textContent = pal.name;
  }

  updateSectionSelectorUI() {
    const sec = this.state.sections.find(s => s.id === this.composerState.selectedSectionId) || this.state.sections[0];
    this.currentSectionLabel.textContent = sec ? sec.title : 'Section';
  }

  /* ========================================================================
     Section Popover (Picture 3: List of Sections with Yellow Checkmark)
     ======================================================================== */

  renderSectionPopover() {
    if (!this.sectionOptionsList) return;
    this.sectionOptionsList.innerHTML = '';

    this.state.sections.forEach(sec => {
      const isSelected = this.composerState.selectedSectionId === sec.id;
      const row = document.createElement('div');
      row.className = `section-option-row ${isSelected ? 'is-selected' : ''}`;
      row.innerHTML = `
        <span class="section-option-title">${this.escapeHtml(sec.title)}</span>
        <span class="section-check-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </span>
      `;

      row.addEventListener('click', (e) => {
        e.stopPropagation();
        this.composerState.selectedSectionId = sec.id;
        if (!this.editingCardId) {
          this.syncActiveDraftFromInputs();
        }
        this.updateSectionSelectorUI();
        this.closeAllPopovers();
        this.showToast(`Section set to ${sec.title}`);
      });

      this.sectionOptionsList.appendChild(row);
    });
  }

  toggleSectionPopover(e) {
    if (e) e.stopPropagation();
    const isHidden = !this.sectionSelectPopover || this.sectionSelectPopover.hidden;
    this.closeAllPopovers();
    if (isHidden && this.sectionSelectPopover) {
      this.renderSectionPopover();
      this.sectionSelectPopover.hidden = false;
    }
  }

  /* ========================================================================
     Post Fields Modal (Picture 4: Post Fields Panel)
     ======================================================================== */

  openPostFieldsModal(e) {
    if (e) e.stopPropagation();
    this.closeAllPopovers();
    if (this.postFieldsModal) {
      this.renderCustomFieldsList();
      this.postFieldsModal.hidden = false;
    }
  }

  closePostFieldsModal() {
    if (this.postFieldsModal) {
      this.postFieldsModal.hidden = true;
    }
  }

  closeAllPopovers() {
    if (this.colorSelectPopover) this.colorSelectPopover.hidden = true;
    if (this.sectionSelectPopover) this.sectionSelectPopover.hidden = true;
    if (this.colorPaletteDropdown) this.colorPaletteDropdown.hidden = true;
    if (this.sectionContextMenu) this.sectionContextMenu.hidden = true;
    if (this.boardContextMenu) this.boardContextMenu.hidden = true;
    if (this.cardContextMenu) this.cardContextMenu.hidden = true;
    this.closeEmojiPicker();
  }

  /* ========================================================================
     Padlet-Authentic 336px x 377px Emoji Picker Popover (8 Categories & Reactions)
     ======================================================================== */

  initEmojiPicker() {
    this.emojiPickerPopover = document.getElementById('emojiPickerPopover');
    this.emojiSearchInput = document.getElementById('emojiSearchInput');
    this.emojiSearchClearBtn = document.getElementById('emojiSearchClearBtn');
    this.emojiPickerContent = document.getElementById('emojiPickerContent');
    this.emojiCategoryTabs = document.getElementById('emojiCategoryTabs');

    if (!this.emojiPickerPopover) return;

    this.emojiKeywords = {
      '😀': 'grinning face happy smile laugh',
      '😃': 'smiling face big eyes happy joy',
      '😄': 'smiling face open mouth laughing',
      '😁': 'beaming face teeth smile grin',
      '😆': 'grinning squinting laughing lol',
      '😅': 'sweat smile nervous relief',
      '😂': 'tears joy laughing haha funny lol',
      '🤣': 'rofl rolling floor laughing lol',
      '😊': 'smiling blush warm kind happy',
      '😇': 'halo angel innocent blessed',
      '🙂': 'slightly smiling smile fine okay',
      '🙃': 'upside down silly sarcasm irony',
      '😉': 'winking wink flirt playful',
      '😌': 'relieved calm peaceful relaxed',
      '😍': 'heart eyes in love adore crush',
      '🥰': 'smiling hearts loved affectionate',
      '😘': 'blow kiss kissing love romantic',
      '😗': 'kissing kiss whistle',
      '😙': 'kissing smiling eyes kiss blush',
      '😚': 'kissing closed eyes blush kiss',
      '😋': 'yum delicious tasty licking food',
      '😛': 'tongue playful cheeky silly',
      '😝': 'squinting tongue lol funny tease',
      '😜': 'winking tongue crazy wink wacky',
      '🤪': 'zany face wild crazy goofy',
      '🤨': 'raised eyebrow skeptic doubt suspicious',
      '🧐': 'monocle classy curious inspect study',
      '🤓': 'nerd geek glasses smart study',
      '😎': 'sunglasses cool stylish shades awesome',
      '🥸': 'disguise mustache glasses undercover incognito',
      '🤩': 'star struck excited amazed awesome',
      '🥳': 'partying party celebration happy birthday celebrate',
      '😏': 'smirk smirking smug flirt suggestive',
      '😒': 'unamused annoyed displeased unimpressed',
      '😞': 'disappointed sad down upset regret',
      '😔': 'pensive thoughtful sad mournful',
      '😟': 'worried concerned anxious nervous',
      '😕': 'confused puzzled hesitant unsure',
      '🙁': 'slightly frowning sad frown',
      '☹️': 'frowning sad sorrow unhappy',
      '😣': 'persevering struggle upset pain',
      '😖': 'confounded upset distressed irritated',
      '😫': 'tired weary exhausted stressed',
      '😩': 'weary crying upset tired despair',
      '🥺': 'pleading begging cute puppy eyes please',
      '😢': 'crying tear sad upset grief',
      '😭': 'loudly crying sob bawling tears upset',
      '😤': 'triumph steam angry determined pride',
      '😠': 'angry mad annoyed furious irritated',
      '😡': 'pouting rage furious mad red',
      '🤬': 'cursing swearing angry symbols mad',
      '🤯': 'exploding head mind blown shocked amazed',
      '😳': 'flushed embarrassed surprised blush wide eyes',
      '🥵': 'hot face sweat heat summer warm',
      '🥶': 'cold face freezing ice winter frost',
      '😱': 'screaming fear scream terrified scared shock',
      '😨': 'fearful scared worried anxious afraid',
      '😰': 'anxious sweat scared worried blue',
      '😥': 'sad relieved whew phew close call',
      '😓': 'downcast sweat discouraged overwhelmed',
      '🤗': 'hugging hug warm embrace welcome open',
      '🤔': 'thinking ponder wonder consider hmm question',
      '🫣': 'peeking eye scared curious hiding peek',
      '🤭': 'hand mouth giggle oops chuckle shy',
      '🫢': 'open eyes hand mouth gasp shocked surprised',
      '🫡': 'saluting salute respect yes sir honor',
      '🤫': 'shushing quiet secret whisper silence shh',
      '🫠': 'melting melt hot sarcasm dissolving',
      '🤥': 'lying liar pinocchio nose deception',
      '😶': 'no mouth silent blank speechless mute',
      '🫥': 'dotted face invisible disappearing unseen fade',
      '😐': 'neutral poker straight face deadpan fine',
      '🫤': 'diagonal mouth skeptical unsure confused meh',
      '😑': 'expressionless blank emotionless flat done',
      '🫨': 'shaking vibrating shock earthquake tremble',
      '😬': 'grimacing awkward yikes tense nervous',
      '🙄': 'rolling eyes annoyed Whatever bored sarcasm',
      '😯': 'hushed surprised gasp astonishment',
      '😦': 'frowning open mouth stunned surprise',
      '😧': 'anguished shocked alarmed hurt',
      '😮': 'open mouth wow oh surprise gasp',
      '😲': 'astonished shocked amazed stunned',
      '🥱': 'yawning yawn tired sleepy boring bedtime',
      '😴': 'sleeping sleep zzz tired goodnight bedtime',
      '🤤': 'drooling drool hungry delicious desire craving',
      '😪': 'sleepy tired snot bubble resting dozing',
      '😵': 'dizzy knocked out stunned dead unconscious',
      '😵‍💫': 'spiral eyes dizzy disoriented hypnotized confused',
      '🤐': 'zipper mouth secret quiet silent locked',
      '🥴': 'woozy drunk tipsy dizzy confused dazed',
      '🤢': 'nauseated sick gross disgust ill green',
      '🤮': 'vomiting vomit puke throw up barf sick',
      '🤧': 'sneezing sneeze tissue cold sick allergy',
      '😷': 'medical mask sick covid illness virus doctor',
      '🤒': 'thermometer sick fever temperature ill',
      '🤕': 'bandage head hurt injured pain wound',
      '🤑': 'money face rich cash wealthy dollar profit',
      '🤠': 'cowboy hat western yeehaw ranch sheriff',
      '😈': 'devil purple horns evil mischievous smirk',
      '👿': 'angry devil demon upset bad furious',
      '👹': 'ogre oni monster japanese mask folklore',
      '👺': 'goblin tengu red mask long nose japanese',
      '🤡': 'clown circus funny scary party joke',
      '💩': 'poop pile poo brown stinky funny smiling',
      '👻': 'ghost spooky halloween spirit boo phantom',
      '💀': 'skull dead skeleton dying lol dead funny',
      '☠️': 'skull crossbones poison danger death pirate',
      '👽': 'alien ufo extraterrestrial martian sci fi space',
      '👾': 'alien monster video game 8bit pixel retro arcade',
      '🤖': 'robot android sci fi tech machine cyber',
      '🎃': 'jack o lantern pumpkin halloween fall spooky autumn',
      '😺': 'grinning cat smiling kitty meow feline pet',
      '😸': 'grinning cat smiling eyes meow joyful kitty',
      '😹': 'cat tears joy laughing kitty lol funny',
      '😻': 'heart eyes cat love kitten crush feline',
      '😼': 'cat wry smile smirk kitty cheeky sly',
      '😽': 'kissing cat kiss kitty feline sweet',
      '🙀': 'weary cat scream scared shock frightened horror',
      '😿': 'crying cat sad tear kitten unhappy weep',
      '😾': 'pouting cat grumpy mad angry upset feline',
      '👋': 'wave waving hello goodbye bye hi greeting',
      '🤚': 'raised back hand stop talk to hand pause',
      '🖐️': 'hand splayed five fingers stop high five',
      '✋': 'raised hand stop halt high five question answer',
      '🖖': 'vulcan salute spock star trek live long prosper',
      '👌': 'ok okay hand perfect excellent correct nice',
      '🤌': 'pinched fingers italian chef kiss what do you mean',
      '🤏': 'pinching hand small little tiny bit amount',
      '✌️': 'victory hand peace two signs deuces v sign',
      '🤞': 'crossed fingers good luck hope wish promise',
      '🫰': 'finger heart love kpop korean heart snap',
      '🤟': 'love you hand gesture sign language ily rock',
      '🤘': 'sign horns rock on metal concert party music',
      '🤙': 'call me hang loose shaka surfing phone chill',
      '👈': 'point left pointer finger left direction west',
      '👉': 'point right pointer finger right direction east',
      '👆': 'point up pointing finger top up north look',
      '🖕': 'middle finger rude insult offensive gesture',
      '👇': 'point down pointing finger bottom down south',
      '☝️': 'index pointing up finger one attention listen point',
      '🫵': 'pointing index viewer you point target choice',
      '👍': 'thumbs up good like approve yes agree great positive',
      '👎': 'thumbs down bad dislike disapprove no negative poor',
      '✊': 'raised fist solidarity power protest punch strength',
      '👊': 'oncoming fist bump bro punch fight hit impact',
      '🤛': 'left facing fist bump punch greeting hit',
      '🤜': 'right facing fist bump punch greeting hit',
      '👏': 'clapping hands applause bravo praise good job celebrate',
      '🙌': 'raising hands celebrate praise hooray yay hallelujah',
      '🫶': 'heart hands love care affection support kindness',
      '👐': 'open hands hug welcome jazz hands honest care',
      '🤲': 'palms up together pray prayer ask blessing hold',
      '🤝': 'handshake agreement deal partnership greeting meet shaking',
      '🙏': 'folded hands pray thank you please gratitude namaste hope',
      '❤️': 'red heart love passion romance affection favorite like',
      '🧡': 'orange heart care friendship warm energy love',
      '💛': 'yellow heart friendship happy bright kindness joy',
      '💚': 'green heart nature health envy eco friendly luck',
      '💙': 'blue heart trust peace loyalty calm harmony cold',
      '💜': 'purple heart royalty luxury compassion affection kpop',
      '🖤': 'black heart dark gothic sorrow grief edgy style',
      '🤍': 'white heart pure peace angel innocence clean calm',
      '🤎': 'brown heart chocolate warmth earth cocoa skin',
      '💔': 'broken heart breakup sad hurt heartbreak divorce grief',
      '❤️‍🔥': 'heart on fire passionate love burning desire intense',
      '❤️‍🩹': 'mending heart healing recovery better bandage heal',
      '❣️': 'heart exclamation love punctuation point emphasis',
      '💕': 'two hearts love sweet floating pink romance couple',
      '💞': 'revolving hearts love affection revolving swirling spin',
      '💓': 'beating heart pulse heartbeat alive excite vibration',
      '💗': 'growing heart expanding love flutter affection triple',
      '💖': 'sparkling heart shiny love glitter magical sweet',
      '💘': 'heart with arrow cupid romance love crush Valentine',
      '💝': 'heart with ribbon gift present wrapped love surprise',
      '💟': 'heart decoration square badge purple motif sign',
      '✨': 'sparkles stars magic shiny clean glitter twinkle bright',
      '⭐': 'star gold favorite rating celestial yellow space review',
      '🌟': 'glowing star shine bright sparkle special award achievement',
      '🔥': 'fire flame hot lit viral burn trend heat passion',
      '💥': 'collision explosion bang boom crash hit impact blast',
      '💯': 'hundred points 100 perfect score keep it real complete',
      '🎉': 'party popper celebration congrats celebrate congrats tada',
      '🎊': 'confetti ball celebration party festival joy fun',
      '💡': 'light bulb idea inspiration smart solution electric bright',
      '🚀': 'rocket ship launch space fast speed startup boost crypto moon',
      '🏆': 'trophy winner first place gold champion achievement award prize',
      '🎯': 'bullseye direct hit target goal focus aim accurate darts',
      '👀': 'eyes looking see watch peep curious look examine inspect',
      '🌈': 'rainbow pride colorful weather hope nature sky spectrum',
      '☀️': 'sun sunny summer bright warm daylight weather morning',
      '⚡': 'high voltage lightning bolt zap shock thunder power fast energy',
      '☕': 'coffee hot drink tea morning breakfast cafe espresso mug',
      '🍕': 'pizza slice pepperoni cheese italian food snack lunch fast food',
      '🍔': 'hamburger burger fast food beef cheeseburger snack meal',
      '🐶': 'dog puppy pet canine animal cute best friend barking',
      '🐱': 'cat kitten feline pet animal cute meow purr kitty'
    };

    this.emojiCategories = [
      {
        id: 'people',
        name: 'Smileys & People',
        emojis: [
          '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰',
          '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🥸', '🤩', '🥳',
          '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤',
          '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🫣', '🤭',
          '🫢', '🫡', '🤫', '🫠', '🤥', '😶', '🫥', '😐', '🫤', '😑', '🫨', '😬', '🙄', '😯', '😦', '😧',
          '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '😵‍💫', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕',
          '🤑', '🤠', '😈', '👿', '👹', '👺', '🤡', '💩', '👻', '💀', '☠️', '👽', '👾', '🤖', '🎃', '😺',
          '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾', '👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏',
          '✌️', '🤞', '🫰', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '🫵', '👍', '👎', '✊',
          '👊', '🤛', '🤜', '👏', '🙌', '🫶', '👐', '🤲', '🤝', '🙏'
        ]
      },
      {
        id: 'nature',
        name: 'Animals & Nature',
        emojis: [
          '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐽', '🐸', '🐵',
          '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗',
          '🐴', '🦄', '🐝', '🪱', '🐛', '🦋', '🐌', '🐞', '🐜', '🪰', '🪲', '🪳', '🦟', '🦗', '🕷️', '🕸️',
          '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳',
          '🐋', '🦈', '🦭', '🐊', '🐅', '🐆', '🦓', '🦍', '🦧', '🐘', '🦛', '🦏', '🐪', '🐫', '🦒', '🦘',
          '🌲', '🌳', '🌴', '🌱', '🌿', '☘️', '🍀', '🪴', '🎋', '🍃', '🍂', '🍁', '🍄', '🌾', '💐', '🌷',
          '🌹', '🥀', '🌺', '🌸', '🌼', '🌻', '🌞', '🌝', '⭐', '🌟', '✨', '⚡', '💥', '🔥', '🌈', '☀️',
          '🌤️', '⛅', '☁️', '🌧️', '⛈️', '🌩️', '🌨️', '❄️', '⛄', '💨', '💧', '🫧', '🌊'
        ]
      },
      {
        id: 'food',
        name: 'Food & Drinks',
        emojis: [
          '🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥',
          '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶️', '🌽', '🥕', '🫒', '🧄', '🧅', '🥔', '🍠', '🥐',
          '🥯', '🍞', '🥖', '🥨', '🧀', '🥚', '🍳', '🧈', '🥞', '🧇', '🥓', '🥩', '🍗', '🍖', '🌭', '🍔',
          '🍟', '🍕', '🥪', '🥙', '🌮', '🌯', '🥗', '🥘', '🥫', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🥟',
          '🍤', '🍙', '🍚', '🍘', '🍥', '🍢', '🍡', '🍧', '🍨', '🍦', '🥧', '🧁', '🍰', '🎂', '🍮', '🍭',
          '🍬', '🍫', '🍿', '🍩', '🍪', '🌰', '🥜', '🍯', '🥛', '☕', '🍵', '🧃', '🥤', '🧋', '🍺', '🍻',
          '🥂', '🍷', '🍸', '🍹', '🍾', '🧊'
        ]
      },
      {
        id: 'activity',
        name: 'Activities',
        emojis: [
          '⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🏒', '🏏', '🥅', '⛳', '🪁',
          '🏹', '🎣', '🤿', '🥊', '🥋', '🛹', '🛼', '⛸️', '🎿', '⛷️', '🏂', '🏋️', '🤸', '⛹️', '🤺', '🤾',
          '🏌️', '🏇', '🧘', '🏄', '🏊', '🤽', '🚣', '🧗', '🚴', '🏆', '🥇', '🥈', '🥉', '🏅', '🎖️', '🎫',
          '🎟️', '🎪', '🎭', '🎨', '🎬', '🎤', '🎧', '🎼', '🎹', '🥁', '🎷', '🎺', '🎸', '🎻', '🎲', '♟️',
          '🎯', '🎳', '🎮', '🎰', '🧩'
        ]
      },
      {
        id: 'travel',
        name: 'Travel & Places',
        emojis: [
          '🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐', '🚚', '🚛', '🚜', '🛴', '🚲', '🛵',
          '🏍️', '🚨', '🚔', '🚍', '🚘', '🚠', '🚃', '🚋', '🚂', '🚆', '🚇', '🚊', '🚁', '✈️', '🛫', '🛬',
          '🚀', '🛸', '⛵', '🚤', '🛳️', '⛴️', '🚢', '⚓', '⛽', '🚧', '🚥', '🚦', '🗿', '🗽', '🗼', '🏰',
          '🏟️', '🎡', '🎢', '🏖️', '🏝️', '🌋', '⛰️', '🏔️', '🏕️', '⛺', '🏠', '🏡', '🏢', '🏬',
          '🏥', '🏦', '🏨', '🏪', '🏫', '🏛️', '⛪', '🕌', '⛩️'
        ]
      },
      {
        id: 'objects',
        name: 'Objects',
        emojis: [
          '⌚', '📱', '📲', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '🕹️', '💾', '💿', '📀', '📷', '📸', '📹', '🎥',
          '📽️', '📞', '☎️', '📟', '📠', '📺', '📻', '🎙️', '⏰', '🕰️', '⌛', '⏳', '📡', '🔋', '🔌', '💡',
          '🔦', '🕯️', '💸', '💵', '💴', '💶', '💷', '🪙', '💰', '💳', '💎', '⚖️', '🪜', '🧰', '🔧', '🔨',
          '⚒️', '🛠️', '⛏️', '🔩', '⚙️', '🧱', '⛓️', '🧲', '🔫', '💣', '🧨', '🔪', '🗡️', '⚔️', '🛡️', '🔮',
          '📿', '💈', '⚗️', '🔭', '🔬', '🩹', '🩺', '💊', '💉', '🧬', '🧹', '🧺', '🧻', '🚽', '🚿', '🛁',
          '🧼', '🪥', '🪒', '🧽', '🧴', '🔑', '🗝️', '🚪', '🪑', '🛏️', '🧸', '🖼️', '🛍️', '🛒', '🎁', '🎈',
          '🎀', '🎉', '🎊', '✉️', '📩', '📨', '📧', '💌', '📦', '🏷️', '📜', '📃', '📄', '📑', '🧾', '📊',
          '📈', '📉', '📋', '📁', '📂', '🗂️', '📰', '📓', '📕', '📗', '📘', '📙', '📚', '📖', '🔖', '🔗',
          '📎', '🖇️', '📐', '📏', '📌', '📍', '✂️', '🖊️', '🖋️', '✒️', '🖌️', '🖍️', '📝', '✏️', '🔍', '🔎',
          '🔒', '🔓'
        ]
      },
      {
        id: 'symbols',
        name: 'Symbols',
        emojis: [
          '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❤️‍🔥', '❤️‍🩹', '❣️', '💕', '💞', '💓',
          '💗', '💖', '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉️', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️', '🛐',
          '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓', '🆔', '⚛️', '☢️', '☣️', '📴',
          '📳', '🈶', '🈚', '🆚', '💮', '🉐', '㊙️', '㊗️', '🈴', '🈵', '🈹', '🈲', '🅰️', '🅱️', '🆎', '🅾️',
          '🆘', '❌', '⭕', '🛑', '⛔', '📛', '🚫', '💯', '💢', '♨️', '❗️', '❕', '❓', '❔', '‼️', '⁉️',
          '⚠️', '🚸', '🔱', '⚜️', '🔰', '♻️', '✅', '❇️', '✳️', '❎', '🌐', '💠', '🌀', '💤', '🏧', '🚾',
          '♿', '🅿️', '🈳', '🈂️', '🛂', '🛃', '🛄', '🛅', '🚹', '🚺', '🚼', '🚻', '🚮', '🎦', '📶', '🈁',
          '🆖', '🆗', '🆙', '🆒', '🆕', '🆓', '0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣',
          '🔟', '🔢', '#️⃣', '*️⃣', '▶️', '⏸️', '⏯️', '⏹️', '⏺️', '⏭️', '⏮️', '⏩', '⏪', '⏫', '⏬', '◀️',
          '🔼', '🔽', '➡️', '⬅️', '⬆️', '⬇️', '↗️', '↘️', '↙️', '↖️', '↕️', '↔️', '🔄', '↪️', '↩️', '⤴️',
          '⤵️', '🔀', '🔁', '🔂', '🎵', '🎶', '➕', '➖', '➗', '✖️', '🟰', '♾️', '💲', '💱', '™️', '©️',
          '®️', '✔️', '☑️', '🔘', '🔴', '🟠', '🟡', '🟢', '🔵', '🟣', '⚫', '⚪', '🟤', '🔺', '🔻', '🔸',
          '🔹', '🔶', '🔷', '▫️', '▪️', '◽', '◾', '◻️', '◼️', '🟥', '🟧', '🟨', '🟩', '🟦', '🟪', '⬛',
          '⬜', '🟫', '🔈', '🔇', '🔉', '🔊', '🔔', '🔕', '📣', '📢', '💬', '💭', '🗯️', '♠️', '♣️', '♥️',
          '♦️', '🃏'
        ]
      },
      {
        id: 'flags',
        name: 'Flags',
        emojis: [
          '🚩', '🎌', '🏁', '🏴', '🏳️', '🏳️‍🌈', '🏳️‍⚧️', '🏴‍☠️', '🇦🇺', '🇧🇷', '🇨🇦', '🇨🇳', '🇩🇪', '🇪🇸', '🇫🇷', '🇬🇧',
          '🇮🇳', '🇮🇩', '🇮🇹', '🇯🇵', '🇰🇷', '🇲🇽', '🇳🇱', '🇵🇭', '🇷🇺', '🇸🇦', '🇸🇬', '🇺🇸', '🇻🇳', '🇿🇦'
        ]
      }
    ];

    this.renderEmojiPickerGrid('');

    // Tab buttons
    this.emojiCategoryTabs.querySelectorAll('.emoji-cat-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        const catId = tab.dataset.cat;
        this.selectEmojiCategory(catId);
      });
    });

    // Search filter
    this.emojiSearchInput.addEventListener('input', () => {
      const q = this.emojiSearchInput.value.trim().toLowerCase();
      this.emojiSearchClearBtn.hidden = !q;
      this.renderEmojiPickerGrid(q);
    });

    // Clear search
    this.emojiSearchClearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.emojiSearchInput.value = '';
      this.emojiSearchClearBtn.hidden = true;
      this.renderEmojiPickerGrid('');
    });

    // Prevent clicks inside picker from bubbling
    this.emojiPickerPopover.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  renderEmojiPickerGrid(filterText = '') {
    if (!this.emojiPickerContent) return;
    let html = '';
    const q = filterText.toLowerCase();

    this.emojiCategories.forEach(cat => {
      let filtered = cat.emojis;
      if (q) {
        filtered = cat.emojis.filter(em => {
          const kw = this.emojiKeywords && this.emojiKeywords[em] ? this.emojiKeywords[em] : '';
          return cat.name.toLowerCase().includes(q) || kw.toLowerCase().includes(q) || em === q;
        });
      }

      if (filtered.length > 0) {
        html += `<div class="emoji-category-section" id="emojiSec_${cat.id}">`;
        html += `<div class="emoji-category-title">${this.escapeHtml(cat.name)}</div>`;
        html += `<div class="emoji-grid">`;
        filtered.forEach(em => {
          const hex = em.codePointAt(0).toString(16);
          html += `<button type="button" class="emoji-item-btn" data-emoji="${this.escapeHtml(em)}" data-testid="emoji-icon-${hex}" aria-label="Emoji ${em}">${em}</button>`;
        });
        html += `</div></div>`;
      }
    });

    if (!html) {
      html = `<div style="text-align: center; color: #9ca3af; padding: 40px 16px; font-size: 13px;">No emojis found</div>`;
    }

    this.emojiPickerContent.innerHTML = html;

    // Attach click listeners to all emoji buttons
    this.emojiPickerContent.querySelectorAll('.emoji-item-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const em = btn.dataset.emoji;
        if (em && this.activeEmojiCardId) {
          this.toggleCardEmojiReaction(this.activeEmojiCardId, em);
          this.closeEmojiPicker();
        }
      });
    });
  }

  selectEmojiCategory(catId) {
    if (!this.emojiCategoryTabs) return;
    this.emojiCategoryTabs.querySelectorAll('.emoji-cat-tab').forEach(t => {
      t.classList.toggle('is-active', t.dataset.cat === catId);
    });
    const sec = document.getElementById(`emojiSec_${catId}`);
    if (sec && this.emojiPickerContent) {
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  openEmojiPicker(anchorElement, cardId) {
    if (!this.emojiPickerPopover) return;
    this.closeAllPopovers();

    this.activeEmojiCardId = cardId;
    if (this.emojiSearchInput) {
      this.emojiSearchInput.value = '';
    }
    if (this.emojiSearchClearBtn) {
      this.emojiSearchClearBtn.hidden = true;
    }
    this.renderEmojiPickerGrid('');

    // Position popover intelligently relative to anchorElement
    const rect = anchorElement.getBoundingClientRect();
    const popoverWidth = 336;
    const popoverHeight = 377;
    const margin = 8;

    let left = rect.left;
    if (left + popoverWidth > window.innerWidth - margin) {
      left = window.innerWidth - popoverWidth - margin;
    }
    if (left < margin) left = margin;

    let top = rect.bottom + 6;
    if (top + popoverHeight > window.innerHeight - margin) {
      top = rect.top - popoverHeight - 6;
    }
    if (top < margin) top = margin;

    this.emojiPickerPopover.style.left = `${Math.round(left)}px`;
    this.emojiPickerPopover.style.top = `${Math.round(top)}px`;
    this.emojiPickerPopover.hidden = false;
  }

  closeEmojiPicker() {
    if (this.emojiPickerPopover) {
      this.emojiPickerPopover.hidden = true;
      this.activeEmojiCardId = null;
    }
  }

  toggleCardEmojiReaction(cardId, emoji) {
    if (!this.requireAuth('react to posts')) return;
    const card = this.findCardById(cardId);
    if (!card) return;

    if (!card.emojiReactions || typeof card.emojiReactions !== 'object') {
      card.emojiReactions = {};
      if (card.reactions > 0) {
        card.emojiReactions['❤️'] = { count: card.reactions, userReacted: !!card.hasReacted };
      }
    }

    if (card.emojiReactions[emoji]) {
      if (card.emojiReactions[emoji].userReacted) {
        card.emojiReactions[emoji].count -= 1;
        card.emojiReactions[emoji].userReacted = false;
        if (card.emojiReactions[emoji].count <= 0) {
          delete card.emojiReactions[emoji];
        }
      } else {
        card.emojiReactions[emoji].count += 1;
        card.emojiReactions[emoji].userReacted = true;
      }
    } else {
      card.emojiReactions[emoji] = { count: 1, userReacted: true };
    }

    // Update aggregate reactions count & user reacted state
    const allCounts = Object.values(card.emojiReactions).map(r => r.count || 0);
    card.reactions = allCounts.reduce((a, b) => a + b, 0);
    card.hasReacted = Object.values(card.emojiReactions).some(r => r.userReacted);

    this.saveState();
    this.updateCardElement(cardId);
    if (this.cardDetailModal && !this.cardDetailModal.hidden && this.activeDetailCardId === cardId) {
      if (this.detailReactionBtn) {
        this.detailReactionBtn.classList.toggle('has-reacted', !!card.hasReacted);
      }
      if (this.detailReactionCount) {
        this.detailReactionCount.textContent = card.reactions > 0 ? card.reactions : '+';
      }
    }
    this.showToast('Reaction updated');

    if (this.backend && this.backend.addReaction) {
      this.backend.addReaction(card.id);
    }
  }

  /* ========================================================================
     Section Column Context Menu (Blueprint Section 2.2: 13-Item Actions)
     ======================================================================== */

  initSectionContextMenu() {
    if (!this.sectionContextMenu) return;

    this.sectionContextMenu.querySelectorAll('.section-menu-color-dot[data-section-color]').forEach(dot => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const sectionId = this.activeSectionContextId;
        const colorKey = dot.dataset.sectionColor || 'default';
        this.sectionContextMenu.hidden = true;
        if (!sectionId || !this.requireAuth('customize sections') || !this.isBoardOwner()) return;
        this.updateSectionStyle(sectionId, { color: colorKey });
      });
    });

    this.sectionContextMenu.querySelectorAll('.menu-action-item').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        const sectionId = this.activeSectionContextId;
        const sectionIndex = this.state.sections.findIndex(s => s.id === sectionId);
        const section = this.state.sections[sectionIndex];

        this.closeSectionContextMenu();
        if (!section && action !== 'add-post') return;

        switch (action) {
          case 'add-post':
            this.openComposer(sectionId);
            break;
          case 'add-component':
            if (!this.requireAuth('add components')) return;
            this.openMicroComponentModal({ placementType: 'section', sectionId });
            break;
          case 'add-board-block-below':
            if (!this.requireAuth('add board blocks') || !this.isBoardOwner()) {
              this.showToast('Only the board owner can add board blocks');
              return;
            }
            this.openMicroComponentModal({ placementType: 'board-after', afterSectionId: sectionId });
            break;
          case 'start-slideshow':
            this.showToast(`Starting slideshow from ${section.title}`);
            break;
          case 'new-section-left': {
            if (!this.requireAuth('create a section')) return;
            const nextNum = this.state.sections.length + 1;
            const newSec = { id: 'sec-' + Date.now(), title: `Section ${nextNum}`, cards: [] };
            this.state.sections.splice(sectionIndex, 0, newSec);
            this.saveState();
            this.renderBoard();
            this.showToast(`Created section to the left`);
            if (this.backend && this.backend.isConnected) {
              this.backend.createSection(newSec);
            }
            break;
          }
          case 'new-section-right': {
            if (!this.requireAuth('create a section')) return;
            const nextNum = this.state.sections.length + 1;
            const newSec = { id: 'sec-' + Date.now(), title: `Section ${nextNum}`, cards: [] };
            this.state.sections.splice(sectionIndex + 1, 0, newSec);
            this.saveState();
            this.renderBoard();
            this.showToast(`Created section to the right`);
            if (this.backend && this.backend.isConnected) {
              this.backend.createSection(newSec);
            }
            break;
          }
          case 'move-section-right': {
            if (sectionIndex < this.state.sections.length - 1) {
              const [removed] = this.state.sections.splice(sectionIndex, 1);
              this.state.sections.splice(sectionIndex + 1, 0, removed);
              this.saveState();
              this.renderBoard();
              this.showToast(`Moved section right`);
            } else {
              this.showToast(`Already at the rightmost position`);
            }
            break;
          }
          case 'customize-section':
            if (!this.requireAuth('customize sections')) return;
            if (!this.isBoardOwner()) {
              this.showToast('Only the board owner can customize sections');
              return;
            }
            this.openCustomizeSectionModal(sectionId);
            break;
          case 'toggle-collapse-section':
            this.toggleSectionCollapsed(sectionId);
            break;
          case 'rename-section': {
            this.startInlineSectionRename(section.id);
            break;
          }
          case 'make-default':
            this.state.sections.forEach(s => s.isDefault = (s.id === sectionId));
            this.saveState();
            this.showToast(`${section.title} is now default section`);
            break;
          case 'copy-section-name':
            navigator.clipboard?.writeText(section.title);
            this.showToast('Section name copied to clipboard!');
            break;
          case 'copy-breakout-link':
            navigator.clipboard?.writeText(`${window.location.href.split('#')[0]}#sec-${section.id}`);
            this.showToast('Breakout room link copied!');
            break;
          case 'delete-section': {
            if (!this.requireAuth('delete sections')) return;
            if (this.state.sections.length <= 1) {
              this.showToast('Cannot delete the only section on the board.');
              return;
            }
            const confirmed = await this.showConfirmModal({
              title: 'Delete section?',
              message: `Are you sure you want to delete "${section.title}" and all its posts? This cannot be undone.`,
              confirmLabel: 'Delete section',
              danger: true
            });
            if (confirmed) {
              const prevSec = sectionIndex > 0 ? this.state.sections[sectionIndex - 1] : null;
              const fallbackAfterId = prevSec ? prevSec.id : null;
              const boardBlocks = this.getBoardBlocks();
              let blocksChanged = false;
              boardBlocks.forEach(b => {
                if (b.afterSectionId === sectionId) {
                  b.afterSectionId = fallbackAfterId;
                  blocksChanged = true;
                }
              });
              this.state.sections = this.state.sections.filter(s => s.id !== sectionId);
              this.saveState();
              this.renderBoard();
              this.updateSectionSelectorUI();
              this.showToast(`Deleted ${section.title}`);
              if (blocksChanged && this.isBoardOwner()) {
                this.syncSettingsToCloud();
              }
              if (this.backend && this.backend.isConnected) {
                this.backend.deleteSection(sectionId);
              }
            }
            break;
          }
        }
      });
    });
  }

  showConfirmModal({ title = 'Confirm', message = '', confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = false } = {}) {
    return new Promise((resolve) => {
      let modal = document.getElementById('padlesConfirmModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'padlesConfirmModal';
        modal.className = 'submodal-backdrop padles-confirm-backdrop';
        modal.innerHTML = `
          <div class="submodal-dialog padles-confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="padlesConfirmTitle" aria-describedby="padlesConfirmMsg">
            <div class="padles-confirm-header">
              <h4 id="padlesConfirmTitle" class="padles-confirm-title"></h4>
              <button type="button" id="padlesConfirmCloseBtn" class="modal-close" aria-label="Close">&times;</button>
            </div>
            <p id="padlesConfirmMsg" class="padles-confirm-message"></p>
            <div class="padles-confirm-actions">
              <button type="button" id="padlesConfirmCancelBtn" class="padles-confirm-cancel-btn"></button>
              <button type="button" id="padlesConfirmOkBtn" class="padles-confirm-ok-btn"></button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
      }

      const titleEl = modal.querySelector('#padlesConfirmTitle');
      const msgEl = modal.querySelector('#padlesConfirmMsg');
      const cancelBtn = modal.querySelector('#padlesConfirmCancelBtn');
      const okBtn = modal.querySelector('#padlesConfirmOkBtn');
      const closeBtn = modal.querySelector('#padlesConfirmCloseBtn');

      if (titleEl) titleEl.textContent = title;
      if (msgEl) msgEl.textContent = message;
      if (cancelBtn) cancelBtn.textContent = cancelLabel;
      if (okBtn) {
        okBtn.textContent = confirmLabel;
        okBtn.classList.toggle('is-danger', Boolean(danger));
      }

      let settled = false;
      const finish = (result) => {
        if (settled) return;
        settled = true;
        modal.hidden = true;
        window.removeEventListener('keydown', onKeyDown, true);
        resolve(result);
      };

      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          finish(false);
        }
      };

      if (closeBtn) closeBtn.onclick = () => finish(false);
      if (cancelBtn) cancelBtn.onclick = () => finish(false);
      if (okBtn) okBtn.onclick = () => finish(true);
      modal.onclick = (e) => {
        if (e.target === modal) finish(false);
      };

      window.addEventListener('keydown', onKeyDown, true);
      modal.hidden = false;
      setTimeout(() => (danger ? cancelBtn : okBtn)?.focus(), 20);
    });
  }

  openCustomizeSectionModal(sectionId) {
    const section = (this.state.sections || []).find(s => s.id === sectionId);
    if (!section) return;

    const palette = this.getSectionColorPalette();
    const cur = this.getSectionStyle(sectionId);

    let modal = document.getElementById('customizeSectionModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'customizeSectionModal';
      modal.className = 'submodal-backdrop';
      modal.innerHTML = `
        <div class="submodal-dialog customize-section-dialog" role="dialog" aria-modal="true" aria-labelledby="customizeSectionTitle">
          <div class="submodal-header">
            <h4 id="customizeSectionTitle">Customize section</h4>
            <button type="button" id="closeCustomizeSectionBtn" class="modal-close" aria-label="Close">&times;</button>
          </div>
          <form class="submodal-body customize-section-form" id="customizeSectionForm">
            <div class="customize-section-field">
              <label>Bar Color</label>
              <div class="customize-section-colors" id="customizeSectionColors"></div>
            </div>
            <div class="customize-section-field">
              <label for="customizeSectionIconInput">Icon / Emoji (optional)</label>
              <div style="display:flex; gap:8px; align-items:center;">
                <input type="text" id="customizeSectionIconInput" class="tool-modal-input" maxlength="8" placeholder="e.g. 🔬" style="width:90px; text-align:center;" />
                <div class="customize-section-emoji-presets" id="customizeSectionEmojiPresets"></div>
              </div>
            </div>
            <div class="customize-section-field">
              <label for="customizeSectionDescInput">Subtitle / Description (optional)</label>
              <input type="text" id="customizeSectionDescInput" class="tool-modal-input" maxlength="140" placeholder="Short description under the section bar..." />
            </div>
            <div class="customize-section-footer">
              <button type="button" id="resetCustomizeSectionBtn" class="padles-confirm-cancel-btn">Reset</button>
              <button type="submit" class="padles-confirm-ok-btn">Save</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelector('#closeCustomizeSectionBtn')?.addEventListener('click', () => { modal.hidden = true; });
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
    }

    const titleEl = modal.querySelector('#customizeSectionTitle');
    if (titleEl) titleEl.textContent = `Customize "${section.title}"`;

    let chosenColor = cur.color;
    const colorsEl = modal.querySelector('#customizeSectionColors');
    if (colorsEl) {
      colorsEl.innerHTML = '';
      Object.entries(palette).forEach(([key, info]) => {
        const swatch = document.createElement('button');
        swatch.type = 'button';
        swatch.className = `customize-section-swatch ${key === chosenColor ? 'active' : ''}`;
        swatch.title = info.label;
        swatch.style.background = info.bg;
        swatch.addEventListener('click', () => {
          chosenColor = key;
          colorsEl.querySelectorAll('.customize-section-swatch').forEach(b => b.classList.remove('active'));
          swatch.classList.add('active');
        });
        colorsEl.appendChild(swatch);
      });
    }

    const iconInput = modal.querySelector('#customizeSectionIconInput');
    const descInput = modal.querySelector('#customizeSectionDescInput');
    if (iconInput) iconInput.value = cur.icon || '';
    if (descInput) descInput.value = cur.description || '';

    const presetsEl = modal.querySelector('#customizeSectionEmojiPresets');
    if (presetsEl) {
      presetsEl.innerHTML = '';
      ['🔬', '🧪', '📚', '💡', '📌', '✅', '🚀', '🎯', 'Clear'].forEach(item => {
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 'customize-section-emoji-btn';
        pBtn.textContent = item;
        pBtn.addEventListener('click', () => {
          if (iconInput) iconInput.value = item === 'Clear' ? '' : item;
        });
        presetsEl.appendChild(pBtn);
      });
    }

    modal.querySelector('#resetCustomizeSectionBtn').onclick = () => {
      this.updateSectionStyle(sectionId, { color: 'default', icon: '', description: '' });
      modal.hidden = true;
      this.showToast('Section style reset');
    };

    modal.querySelector('#customizeSectionForm').onsubmit = (e) => {
      e.preventDefault();
      this.updateSectionStyle(sectionId, {
        color: chosenColor,
        icon: (iconInput?.value || '').trim(),
        description: (descInput?.value || '').trim()
      });
      modal.hidden = true;
      this.showToast('Section customized');
    };

    modal.hidden = false;
    setTimeout(() => descInput?.focus(), 40);
  }

  openSectionContextMenu(sectionId, targetEl, mouseEvent = null) {
    this.closeAllPopovers();
    this.activeSectionContextId = sectionId;
    if (!this.sectionContextMenu || (!targetEl && !mouseEvent)) return;

    const isLoggedIn = this.isUserLoggedIn();
    const isOwner = this.isBoardOwner();
    const secStyle = this.getSectionStyle(sectionId);
    const guestAllowed = new Set(['start-slideshow', 'copy-section-name', 'toggle-collapse-section']);
    if (isLoggedIn) {
      guestAllowed.add('add-post');
      guestAllowed.add('add-component');
    }

    const colorRow = this.sectionContextMenu.querySelector('.section-menu-color-row');
    if (colorRow) {
      colorRow.style.display = isOwner ? 'flex' : 'none';
      colorRow.querySelectorAll('.section-menu-color-dot').forEach(dot => {
        dot.classList.toggle('active', dot.dataset.sectionColor === secStyle.color);
      });
    }

    const collapseLabel = this.sectionContextMenu.querySelector('[data-action="toggle-collapse-section"] span');
    if (collapseLabel) {
      collapseLabel.textContent = secStyle.collapsed ? 'Expand section' : 'Collapse section';
    }

    const isVerticalLayout = ['wall', 'grid', 'stream', 'rows'].includes(document.body.dataset.layoutFormat || 'columns');
    const newLeftLabel = this.sectionContextMenu.querySelector('[data-action="new-section-left"] span');
    const newRightLabel = this.sectionContextMenu.querySelector('[data-action="new-section-right"] span');
    const moveRightLabel = this.sectionContextMenu.querySelector('[data-action="move-section-right"] span');
    if (newLeftLabel) newLeftLabel.textContent = isVerticalLayout ? 'New section above' : 'New section left';
    if (newRightLabel) newRightLabel.textContent = isVerticalLayout ? 'New section below' : 'New section right';
    if (moveRightLabel) moveRightLabel.textContent = isVerticalLayout ? 'Move section down' : 'Move section right';

    this.sectionContextMenu.querySelectorAll('.menu-action-item').forEach(btn => {
      const action = btn.dataset.action;
      if (isOwner || guestAllowed.has(action)) {
        btn.style.display = 'flex';
      } else {
        btn.style.display = 'none';
      }
    });

    const dividers = this.sectionContextMenu.querySelectorAll('.menu-divider');
    dividers.forEach((div, idx) => {
      if (idx === 0) {
        div.style.display = 'block';
      } else {
        div.style.display = isOwner ? 'block' : 'none';
      }
    });

    const menuWidth = 256;
    const menuHeight = 320;
    let left;
    let top;
    if (mouseEvent) {
      left = mouseEvent.clientX;
      top = mouseEvent.clientY;
    } else {
      const rect = targetEl.getBoundingClientRect();
      left = rect.left;
      top = rect.bottom + 6;
    }
    if (left + menuWidth > window.innerWidth - 16) {
      left = window.innerWidth - menuWidth - 16;
    }
    if (top + menuHeight > window.innerHeight - 16) {
      top = Math.max(12, window.innerHeight - menuHeight - 16);
    }
    this.sectionContextMenu.style.top = `${Math.max(12, top)}px`;
    this.sectionContextMenu.style.left = `${Math.max(12, left)}px`;
    this.sectionContextMenu.hidden = false;
  }

  startInlineSectionRename(sectionId) {
    if (!this.requireAuth('rename sections')) return;
    if (!this.isBoardOwner()) return;

    const section = (this.state.sections || []).find(s => s.id === sectionId);
    const colEl = document.getElementById(sectionId);
    const titleEl = colEl?.querySelector('.section-title-text');
    if (!section || !titleEl) return;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'section-title-inline-input';
    input.value = section.title;
    input.maxLength = 80;

    titleEl.replaceWith(input);
    input.focus();
    input.select();

    let finished = false;
    const commit = () => {
      if (finished) return;
      finished = true;
      const nextTitle = input.value.trim();
      if (nextTitle && nextTitle !== section.title) {
        section.title = nextTitle;
        this.saveState();
        this.renderBoard();
        this.updateSectionSelectorUI();
        this.showToast(`Renamed to ${section.title}`);
        if (this.backend && this.backend.isConnected) {
          this.backend.renameSection(section.id, section.title);
        }
      } else {
        this.renderBoard();
      }
    };

    const cancel = () => {
      if (finished) return;
      finished = true;
      this.renderBoard();
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commit();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        cancel();
      }
    });
    input.addEventListener('blur', commit);
  }

  closeSectionContextMenu() {
    if (this.sectionContextMenu) {
      this.sectionContextMenu.hidden = true;
    }
    this.activeSectionContextId = null;
  }

  initBoardContextMenu() {
    if (!this.boardContextMenu) return;

    document.addEventListener('contextmenu', (e) => {
      if (!this.boardContainer || this.boardContainer.style.display === 'none') return;
      if (this.landingView && !this.landingView.hidden) return;
      if (this.dashboardView && !this.dashboardView.hidden) return;
      if (this.authStandaloneView && !this.authStandaloneView.hidden) return;
      if (e.target.closest('.padlet-card, .section-column, .composer-card, .padlet-dropdown-menu, .surface-topbar, .drafts-dock-container, .submodal-backdrop, .modal-overlay, .settings-panel')) {
        return;
      }
      e.preventDefault();
      this.openBoardContextMenu(e);
    });

    this.boardContextMenu.querySelectorAll('.menu-action-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        this.closeAllPopovers();
        switch (action) {
          case 'board-add-post':
            this.openComposer();
            break;
          case 'board-add-component':
            if (!this.requireAuth('add components') || !this.isBoardOwner()) return;
            this.openMicroComponentModal({ placementType: 'board-top' });
            break;
          case 'board-add-section':
            document.getElementById('addSectionBtn')?.click();
            break;
          case 'board-copy-link':
            this.copyBoardLink();
            break;
          case 'board-open-settings':
            this.openSettingsDrawer();
            break;
        }
      });
    });
  }

  openBoardContextMenu(mouseEvent) {
    this.closeAllPopovers();
    if (!this.boardContextMenu || !mouseEvent) return;

    const menuWidth = 220;
    const menuHeight = 180;
    let left = mouseEvent.clientX;
    let top = mouseEvent.clientY;
    if (left + menuWidth > window.innerWidth - 16) {
      left = window.innerWidth - menuWidth - 16;
    }
    if (top + menuHeight > window.innerHeight - 16) {
      top = Math.max(12, window.innerHeight - menuHeight - 16);
    }
    this.boardContextMenu.style.top = `${Math.max(12, top)}px`;
    this.boardContextMenu.style.left = `${Math.max(12, left)}px`;
    this.boardContextMenu.hidden = false;
  }

  /* ========================================================================
     Card 3-Dots Context Menu (Padlet Authentic 14-Item Menu & 6 Swatches)
     ======================================================================== */

  initCardContextMenu() {
    if (!this.cardContextMenu) return;

    this.cardContextMenu.querySelectorAll('.menu-action-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        const card = this.activeContextCard;
        if (!card) {
          this.closeCardContextMenu();
          return;
        }

        const data = this.findCardAndSection(card.id);
        const section = data ? data.section : null;

        this.closeCardContextMenu();

        switch (action) {
          case 'open-post':
            this.openCardDetailModal(card.id);
            break;

          case 'open-new-tab':
            window.open(window.location.href, '_blank');
            this.showToast('Opened post in new tab');
            break;

          case 'download-attachment':
            if (card.attachment && card.attachment.url) {
              triggerDownload(card.attachment.url, card.attachment.title || card.title || 'download');
              this.showToast('Downloading attachment...');
            }
            break;

          case 'copy-link':
            navigator.clipboard?.writeText(`${window.location.href.split('#')[0]}#${card.id}`);
            this.showToast('Post link copied to clipboard!');
            break;

          case 'start-slideshow':
            this.showToast(`Starting slideshow from "${card.title || 'post'}"`);
            break;

          case 'edit-post':
            this.editPost(card.id);
            break;

          case 'add-post-before': {
            if (section) {
              this.openComposer(section.id);
              this.showToast(`Adding post before "${card.title || 'post'}"`);
            }
            break;
          }

          case 'add-post-after': {
            if (section) {
              this.openComposer(section.id);
              this.showToast(`Adding post after "${card.title || 'post'}"`);
            }
            break;
          }

          case 'duplicate-post': {
            if (section) {
              const cardIdx = section.cards.findIndex(c => c.id === card.id);
              const clone = JSON.parse(JSON.stringify(card));
              clone.id = 'card-' + Date.now();
              clone.title = (clone.title || 'Post') + ' (Copy)';
              clone.authorId = this.backend?.getValidAuthUserId ? this.backend.getValidAuthUserId() : null;
              clone.authorName = this.backend?.currentUser?.name || 'Anonymous';
              clone.pinned = false;
              clone.reactions = 0;
              clone.hasReacted = false;
              section.cards.splice(cardIdx + 1, 0, clone);
              this.saveState();
              this.renderBoard();
              this.showToast('Post duplicated!');
              if (this.backend && this.backend.isConnected) {
                this.backend.createPost(clone, section.id);
              }
            }
            break;
          }

          case 'copy-to-another':
            this.showToast('Copied post to clipboard!');
            break;

          case 'transfer-to-another':
            this.showToast('Transfer dialog ready');
            break;

          case 'toggle-pin': {
            card.pinned = !card.pinned;
            this.saveState();
            this.renderBoard();
            this.showToast(card.pinned ? 'Post pinned to top' : 'Post unpinned');
            if (this.backend && this.backend.isConnected) {
              this.backend.updatePost(card);
            }
            break;
          }

          case 'delete-post': {
            if (!this.requireAuth('delete posts')) return;
            if (section) {
              const attachment = card.attachment;
              if (attachment && (attachment.key || attachment.url) && window.padlesR2) {
                const auth = this.getR2AuthContext ? this.getR2AuthContext() : {};
                window.padlesR2.deleteMedia(attachment.key || attachment.url, { authToken: auth.authToken });
              }
              section.cards = section.cards.filter(c => c.id !== card.id);
              this.saveState();
              this.renderBoard();
              this.showToast('Post deleted');
              if (this.backend && this.backend.isConnected) {
                this.backend.deletePost(card.id);
              }
            }
            break;
          }

          case 'report-post': {
            this.showToast('Thank you. Post has been reported for moderation.');
            break;
          }
        }
      });
    });
  }

  openCardContextMenu(card, targetEl, mouseEvent = null) {
    this.closeAllPopovers();
    this.activeContextCard = card;
    if (!this.cardContextMenu) return;

    const canEdit = this.canEditCard(card);
    if (canEdit) {
      this.renderCardMenuColors(card);
    }

    const colorsGroup = document.getElementById('cardMenuColorsGroup');
    const colorsDivider = document.getElementById('cardMenuColorsDivider');
    const actionsDivider = document.getElementById('cardMenuActionsDivider');
    const duplicateGroup = document.getElementById('cardMenuDuplicateGroup');
    const duplicateDivider = document.getElementById('cardMenuDuplicateDivider');
    const pinDeleteGroup = document.getElementById('cardMenuPinDeleteGroup');
    const pinDeleteDivider = document.getElementById('cardMenuPinDeleteDivider');
    const reportGroup = document.getElementById('cardMenuReportGroup');
    const reportDivider = document.getElementById('cardMenuReportDivider');

    if (colorsGroup) colorsGroup.style.display = canEdit ? 'flex' : 'none';
    if (colorsDivider) colorsDivider.style.display = canEdit ? 'block' : 'none';
    if (actionsDivider) actionsDivider.style.display = 'block'; // Sits between top items and order items
    if (duplicateGroup) duplicateGroup.style.display = canEdit ? 'flex' : 'none';
    if (duplicateDivider) duplicateDivider.style.display = canEdit ? 'block' : 'none';
    if (pinDeleteGroup) pinDeleteGroup.style.display = canEdit ? 'flex' : 'none';
    if (pinDeleteDivider) pinDeleteDivider.style.display = canEdit ? 'block' : 'none';
    if (reportGroup) reportGroup.style.display = canEdit ? 'none' : 'flex';
    if (reportDivider) reportDivider.style.display = canEdit ? 'none' : 'block';

    if (this.pinActionLabel) {
      this.pinActionLabel.textContent = card.pinned ? 'Unpin post' : 'Pin post';
    }

    const downloadMenuItem = this.cardContextMenu.querySelector('[data-action="download-attachment"]');
    if (downloadMenuItem) {
      downloadMenuItem.style.display = (card.attachment && card.attachment.url) ? 'flex' : 'none';
    }

    const menuWidth = 256;
    this.cardContextMenu.style.visibility = 'hidden';
    this.cardContextMenu.hidden = false;
    const menuHeight = this.cardContextMenu.offsetHeight || 440;
    this.cardContextMenu.style.visibility = 'visible';

    let left, top;
    if (mouseEvent && typeof mouseEvent.clientX === 'number') {
      left = mouseEvent.clientX;
      top = mouseEvent.clientY;
      if (left + menuWidth > window.innerWidth - 12) {
        left = Math.max(12, window.innerWidth - menuWidth - 12);
      }
      if (top + menuHeight > window.innerHeight - 12) {
        top = Math.max(12, mouseEvent.clientY - menuHeight);
      }
    } else if (targetEl) {
      const rect = targetEl.getBoundingClientRect();
      left = rect.right - menuWidth;
      if (left < 12) left = 12;
      if (left + menuWidth > window.innerWidth - 12) {
        left = window.innerWidth - menuWidth - 12;
      }
      top = rect.bottom + 6;
      if (top + menuHeight > window.innerHeight - 12) {
        const topAbove = rect.top - menuHeight - 6;
        if (topAbove >= 12 && topAbove + menuHeight <= window.innerHeight - 12) {
          top = topAbove;
        } else {
          top = Math.max(12, window.innerHeight - menuHeight - 12);
        }
      }
    } else {
      left = 12;
      top = 12;
    }

    left = Math.max(12, Math.min(left, window.innerWidth - menuWidth - 12));
    top = Math.max(12, Math.min(top, window.innerHeight - menuHeight - 12));

    this.cardContextMenu.style.top = `${top}px`;
    this.cardContextMenu.style.left = `${left}px`;
  }

  closeCardContextMenu() {
    if (this.cardContextMenu) {
      this.cardContextMenu.hidden = true;
    }
    this.activeContextCard = null;
  }

  renderCardMenuColors(card) {
    if (!this.cardMenuColorRow) return;
    this.cardMenuColorRow.innerHTML = '';

    const activeColor = card.color || 'white';

    PALETTES.forEach(pal => {
      const circle = document.createElement('button');
      circle.type = 'button';
      circle.className = `menu-color-circle ${pal.id === activeColor ? 'is-active' : ''}`;
      circle.style.backgroundColor = pal.dot;
      circle.title = pal.name;
      circle.setAttribute('aria-label', `Color ${pal.name}`);

      if (pal.id === 'white') {
        circle.style.border = '1.5px solid rgba(255, 255, 255, 0.4)';
      }

      if (pal.id === activeColor) {
        circle.innerHTML = `
          <svg viewBox="0 0 24 24" width="12" height="12" fill="${pal.id === 'white' ? '#111' : '#111'}">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        `;
      }

      circle.addEventListener('click', (e) => {
        e.stopPropagation();
        card.color = pal.id;
        this.saveState();
        this.renderBoard();
        this.renderCardMenuColors(card);
        this.showToast(`Post color set to ${pal.name}`);

        if (this.backend && this.backend.isConnected) {
          this.backend.updatePost(card);
        }
      });

      this.cardMenuColorRow.appendChild(circle);
    });
  }

  /* ========================================================================
     Post Detail / Expanded Theater View Modal (Padlet Authentic Fullscreen)
     ======================================================================== */

  initCardDetailModal() {
    if (!this.cardDetailModal) return;

    if (this.closeDetailModalBtn) {
      this.closeDetailModalBtn.addEventListener('click', () => this.closeCardDetailModal());
    }

    this.cardDetailModal.addEventListener('click', (e) => {
      if (e.target === this.cardDetailModal) {
        this.closeCardDetailModal();
      }
    });

    if (this.detailReactionBtn) {
      this.detailReactionBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = this.findCardById(this.activeDetailCardId);
        if (!card) return;
        this.openEmojiPicker(this.detailReactionBtn, card.id);
      });
    }

    if (this.detailCommentForm) {
      this.detailCommentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!this.requireAuth('add a comment')) return;
        const text = this.detailCommentInput ? this.detailCommentInput.value.trim() : '';
        if (!text) return;
        const card = this.findCardById(this.activeDetailCardId);
        if (!card) return;

        const commentAuthor = this.backend?.currentUser?.name || 'User';
        if (!card.comments) card.comments = [];
        card.comments.push({
          id: 'comment-' + Date.now(),
          author: 'You',
          author: commentAuthor,
          text: text,
          timestamp: 'Just now'
        });

        if (this.detailCommentInput) this.detailCommentInput.value = '';
        this.saveState();
        this.renderDetailComments(card);
        this.showToast('Comment added!');

        if (this.backend && this.backend.isConnected) {
          this.backend.addComment(card.id, 'Salman Madani', text);
          this.backend.addComment(card.id, commentAuthor, text);
        }
      });
    }

    if (this.detailNextBtn) {
      this.detailNextBtn.addEventListener('click', () => this.navigateDetailModal(1));
    }

    if (this.detailPrevBtn) {
      this.detailPrevBtn.addEventListener('click', () => this.navigateDetailModal(-1));
    }
  }

  openCardDetailModal(cardId) {
    const data = this.findCardAndSection(cardId);
    if (!data) return;
    const { card, section } = data;

    this.activeDetailCardId = card.id;

    if (this.detailSectionTitle) this.detailSectionTitle.textContent = section.title;
    if (this.detailPostSubject) this.detailPostSubject.textContent = card.title || 'Untitled Post';

    if (this.detailMediaCanvas) {
      this.detailMediaCanvas.innerHTML = '';
      if (card.attachment) {
        const att = card.attachment;
        if (att.type === 'micro-component') {
          this.detailMediaCanvas.innerHTML = `
            <div class="detail-micro-component-stage">
              ${renderMicroComponentInnerHtml(att.componentType, att.data, { compact: false })}
            </div>
          `;
          this.refreshCountdownDisplays();
        } else if (att.type === 'poll') {
          const votedOptions = JSON.parse(localStorage.getItem(`padles_voted_${card.id}`) || '[]');
          const totalVotes = att.totalVotes || 0;
          let optionsHtml = '';
          (att.options || []).forEach(opt => {
            const isVoted = votedOptions.includes(opt.id);
            const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
            optionsHtml += `
              <button type="button" class="card-poll-option-btn ${isVoted ? 'has-voted' : ''}" data-poll-card="${card.id}" data-opt-id="${opt.id}" style="padding:12px 16px; font-size:14px; margin-bottom:8px;">
                <div class="card-poll-bar-fill" style="width: ${pct}%"></div>
                <span class="card-poll-option-text">${this.escapeHtml(opt.text)}</span>
                <span class="card-poll-option-pct">${pct}% (${opt.votes || 0})</span>
              </button>
            `;
          });
          this.detailMediaCanvas.innerHTML = `
            <div style="width:100%; max-width:520px; background:#ffffff; border-radius:18px; padding:24px; box-shadow:0 16px 40px rgba(0,0,0,0.5); color:#111111;">
              <h2 style="font-size:1.35rem; font-weight:700; margin-bottom:16px; color:#111111;">${this.escapeHtml(att.question || 'Poll')}</h2>
              <div class="card-poll-options">${optionsHtml}</div>
              <div style="font-size:13px; color:#6b7280; margin-top:10px; text-align:right;">
                ${totalVotes} ${totalVotes === 1 ? 'vote' : 'votes'}${att.allowMultiple ? ' • Multiple choices allowed' : ''}
              </div>
            </div>
          `;
          this.detailMediaCanvas.querySelectorAll('.card-poll-option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const cardId = btn.dataset.pollCard;
              const optId = btn.dataset.optId;
              if (cardId && optId) this.voteOnPoll(cardId, optId);
            });
          });
        } else if (att.type === 'padles') {
          this.detailMediaCanvas.innerHTML = `
            <div style="width:90%; max-width:460px; background:rgba(255,255,255,0.1); backdrop-filter:blur(16px); border-radius:20px; padding:28px; text-align:center; color:#ffffff; display:flex; flex-direction:column; gap:14px; align-items:center;">
              <span style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:#fec006;">Padles Board</span>
              <h2 style="margin:0; font-size:1.4rem;">${this.escapeHtml(att.title || 'Linked Board')}</h2>
              <button type="button" id="detailOpenLinkedBoardBtn" class="detail-reaction-btn" style="background:#fec006; color:#111111; font-weight:700;">Open Board ↗</button>
            </div>
          `;
          this.detailMediaCanvas.querySelector('#detailOpenLinkedBoardBtn')?.addEventListener('click', () => {
            if (att.boardId) {
              this.closeCardDetailModal?.();
              this.openBoard(att.boardId);
            }
          });
        } else if (att.type === 'album' && Array.isArray(att.items) && att.items.length > 0) {
          this.detailMediaCanvas.innerHTML = `
            <div class="card-album-carousel detail-album-carousel" data-album-index="0" style="width:90%; max-width:760px;">
              <img src="${this.escapeHtml(att.items[0].url)}" class="card-album-img" style="max-height:66vh;" alt="${this.escapeHtml(att.items[0].title || 'Album photo')}" />
              ${att.items.length > 1 ? `
                <button type="button" class="card-album-nav prev" aria-label="Previous photo">&#8249;</button>
                <button type="button" class="card-album-nav next" aria-label="Next photo">&#8250;</button>
              ` : ''}
              <span class="card-album-counter">1 / ${att.items.length}</span>
            </div>
          `;
          const dCarousel = this.detailMediaCanvas.querySelector('.detail-album-carousel');
          const dImg = dCarousel?.querySelector('.card-album-img');
          const dCounter = dCarousel?.querySelector('.card-album-counter');
          const moveDetailSlide = (nextIdx) => {
            const total = att.items.length;
            const wrapped = ((nextIdx % total) + total) % total;
            dCarousel.dataset.albumIndex = String(wrapped);
            if (dImg) dImg.src = att.items[wrapped].url;
            if (dCounter) dCounter.textContent = `${wrapped + 1} / ${total}`;
          };
          dCarousel?.querySelector('.prev')?.addEventListener('click', () => moveDetailSlide((Number(dCarousel.dataset.albumIndex) || 0) - 1));
          dCarousel?.querySelector('.next')?.addEventListener('click', () => moveDetailSlide((Number(dCarousel.dataset.albumIndex) || 0) + 1));
        } else if (att.type === 'youtube' && att.embedUrl) {
          const safeEmbed = this.sanitizeUrl(att.embedUrl);
          this.detailMediaCanvas.innerHTML = safeEmbed ? `
            <div class="card-youtube-embed" style="width:90%; max-width:800px; border-radius:16px;">
              <iframe src="${safeEmbed}" title="${this.escapeHtml(att.title || 'YouTube')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          ` : '';
        } else if (att.type === 'spotify' && att.embedUrl) {
          const safeEmbed = this.sanitizeUrl(att.embedUrl);
          this.detailMediaCanvas.innerHTML = safeEmbed ? `
            <div class="card-spotify-embed" style="width:90%; max-width:520px;">
              <iframe src="${safeEmbed}" title="${this.escapeHtml(att.title || 'Spotify')}" style="height:232px;" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
            </div>
          ` : '';
        } else if (att.type === 'ai-speech') {
          this.detailMediaCanvas.innerHTML = `
            <div class="card-speech-player detail-speech-player" style="width:90%; max-width:540px; background:rgba(255,255,255,0.1); backdrop-filter:blur(16px); color:#ffffff; padding:28px; border-radius:20px;">
              <button type="button" class="card-speech-play-btn" aria-label="Play AI speech">
                <span class="card-speech-play-icon">▶</span>
                <span class="card-speech-btn-label">Play speech</span>
              </button>
              <div class="card-speech-preview" style="color:rgba(255,255,255,0.92); font-size:15px; line-height:1.6;">${this.escapeHtml(att.text || '')}</div>
            </div>
          `;
          const btn = this.detailMediaCanvas.querySelector('.card-speech-play-btn');
          btn?.addEventListener('click', () => this.toggleSpeechPlayback(att, btn));
        } else if (att.type === 'audio') {
          this.detailMediaCanvas.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; gap:20px; width:90%; max-width:520px; background:rgba(255,255,255,0.08); backdrop-filter:blur(16px); padding:36px 24px; border-radius:24px;">
              <div style="width:80px; height:80px; border-radius:50%; background:rgba(222,49,99,0.25); color:#ff4081; display:flex; align-items:center; justify-content:center;">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" stroke-width="2"/><line x1="8" y1="23" x2="16" y2="23" stroke="currentColor" stroke-width="2"/></svg>
              </div>
              <h3 style="color:#ffffff; font-size:18px; margin:0;">${this.escapeHtml(att.title || 'Audio Reflection')}</h3>
              <audio src="${this.escapeHtml(att.url)}" controls autoplay style="width:100%; max-width:440px;"></audio>
            </div>
          `;
        } else if (att.type === 'location') {
          const embedUrl = att.embedUrl || (att.latitude && att.longitude ? `https://www.openstreetmap.org/export/embed.html?bbox=${att.longitude - 0.01}%2C${att.latitude - 0.01}%2C${att.longitude + 0.01}%2C${att.latitude + 0.01}&layer=mapnik&marker=${att.latitude}%2C${att.longitude}` : '');
          this.detailMediaCanvas.innerHTML = `
            <div style="width:90%; max-width:720px; height:60vh; background:#ffffff; border-radius:20px; overflow:hidden; box-shadow:0 16px 40px rgba(0,0,0,0.5); display:flex; flex-direction:column;">
              ${embedUrl ? `<iframe src="${this.escapeHtml(embedUrl)}" style="flex:1; width:100%; border:none;"></iframe>` : ''}
              <div style="padding:14px 20px; background:#ffffff; display:flex; align-items:center; justify-content:space-between;">
                <span style="color:#111111; font-weight:600; font-size:14px;">${this.escapeHtml(att.title || 'Location')}</span>
                ${att.mapUrl ? `<a href="${this.escapeHtml(att.mapUrl)}" target="_blank" rel="noopener noreferrer" style="color:#de3163; font-weight:600; text-decoration:none; font-size:13px;">Open on OpenStreetMap ↗</a>` : ''}
              </div>
            </div>
          `;
        } else if (att.type === 'video' || att.provider === 'Video Recorder' || att.provider === 'Screen Recorder' || att.category === 'Video Recording' || att.category === 'Screen Recording') {
          if (att.url && !att.videoUrl) {
            this.detailMediaCanvas.innerHTML = `
              <video src="${this.escapeHtml(att.url)}" controls autoplay playsinline style="max-height:68vh; max-width:90%; border-radius:16px; box-shadow:0 16px 40px rgba(0,0,0,0.7);"></video>
            `;
          } else {
            this.detailMediaCanvas.innerHTML = `
              <div style="display:flex;flex-direction:column;align-items:center;gap:16px;max-width:85%;">
                <img src="${this.escapeHtml(att.thumbnailUrl || att.url)}" style="border-radius:16px;box-shadow:0 16px 40px rgba(0,0,0,0.7);max-height:65vh;" alt="${this.escapeHtml(att.caption || '')}" />
                <a href="${this.sanitizeUrl(att.videoUrl, 'https://youtube.com')}" target="_blank" class="detail-reaction-btn" style="background:#ff0000;color:#fff;text-decoration:none;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
                  Watch on YouTube
                </a>
              </div>
            `;
          }
        } else if (card.type === 'link') {
          this.detailMediaCanvas.innerHTML = `
            <div class="detail-text-presentation">
              <img src="${this.escapeHtml(att.thumbnailUrl || att.url)}" style="width:100%;border-radius:12px;margin-bottom:16px;" alt="${this.escapeHtml(att.title || '')}" />
              <h3>${this.escapeHtml(att.title || '')}</h3>
              <p style="color:rgba(255,255,255,0.7);margin-top:8px;">${this.escapeHtml(att.domain || '')}</p>
            </div>
          `;
        } else if (att.thumbnailUrl || att.url) {
          const mediaMeta = classifyMedia(att);
          const safeUrl = this.sanitizeUrl(att.url || att.thumbnailUrl);
          const fileName = att.title || att.caption || 'Document';
          const sizeLabel = formatFileSize(att.size);

          if (mediaMeta.kind === 'pdf' && safeUrl) {
            this.detailMediaCanvas.innerHTML = `
              <iframe src="${safeUrl}" class="detail-doc-iframe" title="${this.escapeHtml(fileName)}"></iframe>
            `;
          } else if (mediaMeta.kind === 'office' && att.url) {
            const officeUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(att.url)}`;
            this.detailMediaCanvas.innerHTML = `
              <iframe src="${this.escapeHtml(officeUrl)}" class="detail-doc-iframe" title="${this.escapeHtml(fileName)}"></iframe>
            `;
          } else if (mediaMeta.kind === 'text' && att.url) {
            this.detailMediaCanvas.innerHTML = `<pre class="detail-text-preview">Loading preview...</pre>`;
            const preEl = this.detailMediaCanvas.querySelector('.detail-text-preview');
            fetch(att.url)
              .then(r => {
                if (!r.ok) throw new Error(`HTTP ${r.status}`);
                return r.text();
              })
              .then(text => {
                if (preEl) preEl.textContent = text;
              })
              .catch(() => {
                if (preEl) preEl.textContent = 'Preview unavailable. Use Download below to open this file.';
              });
          } else if (mediaMeta.kind === 'archive' || mediaMeta.kind === 'file') {
            this.detailMediaCanvas.innerHTML = `
              <div class="detail-text-presentation" style="text-align:center; display:flex; flex-direction:column; align-items:center; gap:14px;">
                <div class="file-badge-pill" style="background:${mediaMeta.badgeColor}; font-size:15px; padding:10px 16px;">${this.escapeHtml(mediaMeta.label)}</div>
                <h3 style="margin:0; font-size:18px; color:#ffffff;">${this.escapeHtml(fileName)}</h3>
                ${sizeLabel ? `<p style="margin:0; color:rgba(255,255,255,0.65); font-size:13px;">${this.escapeHtml(sizeLabel)}</p>` : ''}
              </div>
            `;
          } else {
            this.detailMediaCanvas.innerHTML = `
              <img src="${this.escapeHtml(att.url || att.thumbnailUrl)}" style="max-height:70vh; max-width:90%; border-radius:16px; object-fit:contain; box-shadow:0 16px 40px rgba(0,0,0,0.6);" alt="${this.escapeHtml(fileName)}" />
            `;
          }
        }

        if (att && att.url && att.type !== 'poll' && att.type !== 'location') {
          const safeOpenUrl = this.sanitizeUrl(att.url);
          const toolbar = document.createElement('div');
          toolbar.className = 'detail-media-toolbar';
          toolbar.innerHTML = `
            <button type="button" class="detail-toolbar-btn" id="detailDownloadBtn">Download</button>
            ${safeOpenUrl ? `<a href="${safeOpenUrl}" target="_blank" rel="noopener noreferrer" class="detail-toolbar-btn">Open in new tab ↗</a>` : ''}
          `;
          toolbar.querySelector('#detailDownloadBtn')?.addEventListener('click', () => {
            triggerDownload(att.url, att.title || card.title || 'download');
          });
          this.detailMediaCanvas.appendChild(toolbar);
        }
      } else {
        let bodyHtml = '';
        if (card.body) {
          bodyHtml = this.renderRichText(card.body);
        } else if (card.content) {
          if (card.content.intro) bodyHtml += `<p style="margin-bottom:12px;">${this.escapeHtml(card.content.intro)}</p>`;
          if (card.content.body) bodyHtml += this.renderRichText(card.content.body);
          if (card.content.bullets) {
            bodyHtml += `<ul style="padding-left:20px;display:flex;flex-direction:column;gap:8px;">${card.content.bullets.map(b => `<li>${this.escapeHtml(b)}</li>`).join('')}</ul>`;
          }
        }
        this.detailMediaCanvas.innerHTML = `
          <div class="detail-text-presentation">
            <h2 style="font-size:1.6rem;font-weight:800;margin-bottom:16px;">${this.escapeHtml(card.title || '')}</h2>
            <div class="card-text-content">${bodyHtml || '<p>No additional content</p>'}</div>
          </div>
        `;
      }
    }

    if (this.detailPostBody) {
      let sidebarBody = '';
      if (card.body) {
        sidebarBody = `<div class="card-text-content">${this.renderRichText(card.body)}</div>`;
      } else if (card.content) {
        if (card.content.intro) sidebarBody += `<p>${this.escapeHtml(card.content.intro)}</p>`;
        if (card.content.body) sidebarBody += this.renderRichText(card.content.body);
        if (card.content.bullets) {
          sidebarBody += `<ul>${card.content.bullets.map(b => `<li>${this.escapeHtml(b)}</li>`).join('')}</ul>`;
        }
      } else if (card.attachment && card.attachment.caption) {
        sidebarBody = `<p>${this.escapeHtml(card.attachment.caption)}</p>`;
      }
      this.detailPostBody.innerHTML = sidebarBody || '<p style="color:rgba(255,255,255,0.5);">No description</p>';
    }

    if (this.detailCustomFieldsBox) {
      this.detailCustomFieldsBox.innerHTML = '';
      if (card.customFieldValues && Object.keys(card.customFieldValues).length > 0) {
        for (const [cfId, val] of Object.entries(card.customFieldValues)) {
          if (cfId.startsWith('_') || (val && typeof val === 'object')) continue;
          if (val !== undefined && val !== null && val !== '') {
            const fieldDef = (this.state.customFields || []).find(f => f.id === cfId);
            const fieldName = fieldDef ? fieldDef.name : 'Field';
            let displayVal = val;
            if (fieldDef && fieldDef.type === 'rating') {
              const num = Math.min(10, Math.max(1, parseInt(val, 10) || 0));
              displayVal = '★'.repeat(num);
            }
            const chip = document.createElement('div');
            chip.className = 'card-cf-chip';
            chip.style.margin = '4px 0';
            chip.innerHTML = `<strong>${this.escapeHtml(fieldName)}:</strong> ${this.escapeHtml(String(displayVal))}`;
            this.detailCustomFieldsBox.appendChild(chip);
          }
        }
      }
    }

    if (this.detailReactionBtn) {
      this.detailReactionBtn.classList.toggle('has-reacted', !!card.hasReacted);
    }
    if (this.detailReactionCount) {
      this.detailReactionCount.textContent = card.reactions > 0 ? card.reactions : '+';
    }

    this.renderDetailComments(card);

    const allCards = this.getAllCards();
    const currentIdx = allCards.findIndex(item => item.card.id === card.id);
    if (this.detailCurrentNum) this.detailCurrentNum.textContent = currentIdx >= 0 ? currentIdx + 1 : 1;
    if (this.detailTotalNum) this.detailTotalNum.textContent = allCards.length;

    this.cardDetailModal.hidden = false;
  }

  closeCardDetailModal() {
    if (this.cardDetailModal) {
      this.cardDetailModal.hidden = true;
    }
    if (this.detailMediaCanvas) {
      this.detailMediaCanvas.innerHTML = '';
    }
    this.activeDetailCardId = null;
  }

  renderDetailComments(card) {
    if (!this.detailCommentsList) return;
    this.detailCommentsList.innerHTML = '';

    const comments = card.comments || [];
    if (comments.length === 0) {
      this.detailCommentsList.innerHTML = '<div style="font-size:0.8rem;color:rgba(255,255,255,0.4);font-style:italic;">No comments yet. Be the first to comment!</div>';
      return;
    }

    comments.forEach(c => {
      const bubble = document.createElement('div');
      bubble.className = 'detail-comment-bubble';
      bubble.innerHTML = `
        <div class="detail-comment-author">${this.escapeHtml(c.author || 'User')} <span style="font-weight:400;color:rgba(255,255,255,0.4);margin-left:6px;font-size:0.7rem;">${c.timestamp || ''}</span></div>
        <div class="detail-comment-text">${this.escapeHtml(c.text)}</div>
      `;
      this.detailCommentsList.appendChild(bubble);
    });

    this.detailCommentsList.scrollTop = this.detailCommentsList.scrollHeight;
  }

  navigateDetailModal(direction) {
    const allCards = this.getAllCards();
    if (allCards.length === 0) return;

    let idx = allCards.findIndex(item => item.card.id === this.activeDetailCardId);
    if (idx === -1) idx = 0;

    let nextIdx = idx + direction;
    if (nextIdx < 0) nextIdx = allCards.length - 1;
    if (nextIdx >= allCards.length) nextIdx = 0;

    this.openCardDetailModal(allCards[nextIdx].card.id);
  }

  getAllCards() {
    const list = [];
    this.state.sections.forEach(s => {
      s.cards.forEach(c => list.push({ card: c, section: s }));
    });
    return list;
  }

  findCardAndSection(cardId) {
    for (const section of this.state.sections) {
      const card = section.cards.find(c => c.id === cardId);
      if (card) return { card, section };
    }
    return null;
  }

  findCardById(cardId) {
    const data = this.findCardAndSection(cardId);
    return data ? data.card : null;
  }

  /* ========================================================================
     Schedule Post Modal (Blueprint Section 5.2)
     ======================================================================== */

  initScheduleModal() {
    if (!this.schedulePostModal) return;

    if (this.schedulePostBtn) {
      this.schedulePostBtn.addEventListener('click', () => this.openScheduleModal());
    }
    if (this.closeScheduleBtn) {
      this.closeScheduleBtn.addEventListener('click', () => this.closeScheduleModal());
    }
    if (this.cancelScheduleBtn) {
      this.cancelScheduleBtn.addEventListener('click', () => this.closeScheduleModal());
    }
    if (this.confirmScheduleBtn) {
      this.confirmScheduleBtn.addEventListener('click', () => this.confirmSchedule());
    }

    this.schedulePostModal.addEventListener('click', (e) => {
      if (e.target === this.schedulePostModal) {
        this.closeScheduleModal();
      }
    });
  }

  openScheduleModal() {
    this.closeAllPopovers();
    if (!this.schedulePostModal) return;

    const now = new Date();
    now.setHours(now.getHours() + 1);
    const pad = (n) => String(n).padStart(2, '0');
    const isoLocal = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
    if (this.scheduleDateTimeInput) {
      this.scheduleDateTimeInput.value = isoLocal;
    }
    if (this.scheduleTimezoneText) {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        this.scheduleTimezoneText.textContent = `Timezone: ${tz}`;
      } catch {
        this.scheduleTimezoneText.textContent = 'Timezone: Local time';
      }
    }
    this.schedulePostModal.hidden = false;
  }

  closeScheduleModal() {
    if (this.schedulePostModal) {
      this.schedulePostModal.hidden = true;
    }
  }

  confirmSchedule() {
    const val = this.scheduleDateTimeInput ? this.scheduleDateTimeInput.value : null;
    if (!val) {
      alert('Please select a valid date and time.');
      return;
    }
    const d = new Date(val);
    if (this.activeDraftId) {
      const draft = this.state.drafts.find(dr => dr.id === this.activeDraftId);
      if (draft) {
        draft.scheduledAt = val;
        this.saveState();
      }
    }
    this.closeScheduleModal();
    this.showToast(`Post scheduled for ${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
  }

  /* ========================================================================
     All Tools Modal (Blueprint Section 5.1: 21 Built-In Tools)
     ======================================================================== */

  initAllToolsModal() {
    if (!this.allToolsModal) return;

    if (this.closeAllToolsBtn) {
      this.closeAllToolsBtn.addEventListener('click', () => this.closeAllToolsModal());
    }

    this.allToolsModal.addEventListener('click', (e) => {
      if (e.target === this.allToolsModal) {
        this.closeAllToolsModal();
      }
    });

    if (this.allToolsSearchInput) {
      this.allToolsSearchInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        this.handleAllToolsSearchInput(val);
      });

      this.allToolsSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.submitAllToolsUrlOrFirstMatch();
        }
      });
    }

    if (this.allToolsPasteBtn) {
      this.allToolsPasteBtn.addEventListener('click', async () => {
        try {
          const text = await navigator.clipboard.readText();
          if (text) {
            if (this.allToolsSearchInput) {
              this.allToolsSearchInput.value = text;
              this.handleAllToolsSearchInput(text);
            }
          }
        } catch (e) {
          this.showToast('Unable to read clipboard');
        }
      });
    }

    if (this.allToolsUrlSubmitBtn) {
      this.allToolsUrlSubmitBtn.addEventListener('click', () => {
        this.submitAllToolsUrlOrFirstMatch();
      });
    }

    this.renderAllToolsGrid();
  }

  isValidUrl(text) {
    if (!text) return false;
    try {
      const u = new URL(text);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
      return false;
    }
  }

  handleAllToolsSearchInput(val) {
    const isUrl = this.isValidUrl(val);
    if (this.allToolsUrlSubmitBtn) {
      this.allToolsUrlSubmitBtn.style.display = isUrl ? 'flex' : 'none';
    }
    if (this.allToolsPasteBtn) {
      this.allToolsPasteBtn.style.display = isUrl ? 'none' : 'flex';
    }
    this.renderAllToolsGrid(val);
  }

  submitAllToolsUrlOrFirstMatch() {
    const val = (this.allToolsSearchInput?.value || '').trim();
    if (this.isValidUrl(val)) {
      this.closeAllToolsModal();
      this.attachDirectUrl(val);
    }
  }

  attachDirectUrl(url) {
    try {
      const domain = new URL(url).hostname;
      this.composerState.attachment = {
        type: 'link',
        provider: domain,
        title: url,
        domain: domain,
        thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
        url: url
      };
      this.updateAttachmentPreviewUI();
      this.showToast(`Link attached: ${domain}`);
    } catch (e) {
      this.showToast('Invalid URL');
    }
  }

  openAllToolsModal() {
    this.closeAllPopovers();
    if (!this.allToolsModal) return;
    if (this.allToolsSearchInput) {
      this.allToolsSearchInput.value = '';
    }
    if (this.allToolsUrlSubmitBtn) {
      this.allToolsUrlSubmitBtn.style.display = 'none';
    }
    if (this.allToolsPasteBtn) {
      this.allToolsPasteBtn.style.display = 'flex';
    }
    this.renderAllToolsGrid();
    this.allToolsModal.hidden = false;
    setTimeout(() => this.allToolsSearchInput?.focus(), 50);
  }

  closeAllToolsModal() {
    if (this.allToolsModal) {
      this.allToolsModal.hidden = true;
    }
  }

  renderAllToolsGrid(filter = '') {
    const container = this.allToolsGroupsContainer || this.allToolsGrid;
    if (!container) return;
    container.innerHTML = '';
    const q = filter.toLowerCase().trim();

    TOOL_GROUPS.forEach(group => {
      const matchingTools = group.tools.filter(t => !q || t.name.toLowerCase().includes(q));
      if (matchingTools.length === 0) return;

      const groupGrid = document.createElement('div');
      groupGrid.className = 'all-tools-group-grid';

      matchingTools.forEach(tool => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'all-tools-btn';
        btn.setAttribute('data-tool', tool.id);
        btn.setAttribute('data-testid', tool.testid);
        btn.setAttribute('aria-label', tool.ariaLabel);

        btn.innerHTML = `
          <span class="all-tools-btn-icon text-${tool.colorClass}">${tool.svg}</span>
          <span class="all-tools-btn-label">${tool.name}</span>
          ${tool.isNew ? '<span class="all-tools-badge-new">New</span>' : ''}
        `;

        btn.addEventListener('click', () => {
          this.closeAllToolsModal();
          this.triggerToolAction(tool.id);
        });

        groupGrid.appendChild(btn);
      });

      container.appendChild(groupGrid);
    });
  }

  triggerToolAction(toolId) {
    switch (toolId) {
      case 'padles':
      case 'padlet':
        this.openPadlesBoardPickerModal();
        break;
      case 'upload':
        this.handleToolAction('upload');
        break;
      case 'camera':
        this.openAvRecorderModal('photo');
        break;
      case 'video':
        this.openAvRecorderModal('video');
        break;
      case 'audio':
        this.openAvRecorderModal('audio');
        break;
      case 'screen':
      case 'screenrecord':
        this.openAvRecorderModal('screen');
        break;
      case 'ai-image':
      case 'aiimagesearch':
      case 'arcade':
        this.openAiArtModal();
        break;
      case 'ai-speech':
      case 'aitalk':
        this.openAiSpeechModal();
        break;
      case 'album':
      case 'photoalbum':
        this.handlePhotoAlbumUpload();
        break;
      case 'link':
        this.openLinkModal();
        break;
      case 'youtube':
      case 'videosearch':
        this.openSearchModal('youtube');
        break;
      case 'image-search':
      case 'imagesearch':
        this.openSearchModal('images');
        break;
      case 'gif':
      case 'gifsearch':
        this.openSearchModal('gif');
        break;
      case 'web-search':
      case 'websearch':
        this.openSearchModal('web');
        break;
      case 'draw':
        this.openDrawModal();
        break;
      case 'poll':
        this.openPollModal();
        break;
      case 'spotify':
      case 'audiosearch':
        this.openSpotifyModal();
        break;
      case 'location':
      case 'locationsearch':
        this.openLocationModal();
        break;
      case 'component-divider':
      case 'component-text-block':
      case 'component-countdown':
      case 'component-faq':
      case 'component-link-buttons':
      case 'component-callout': {
        const compType = toolId.replace('component-', '');
        const targetSec = this.composerState?.selectedSectionId || this.state.sections?.[0]?.id;
        this.openMicroComponentModal({
          componentType: compType,
          placementType: 'section',
          sectionId: targetSec
        });
        break;
      }
      default:
        this.showToast(`${toolId} selected`);
        break;
    }
  }

  /* ========================================================================
     Unified AV Studio (Photo, Video, Audio, Screen) — Padlet Parity
     ======================================================================== */

  initAvRecorderModal() {
    if (!this.avRecorderModal) return;

    if (this.avRecorderCloseBtn) {
      this.avRecorderCloseBtn.addEventListener('click', () => this.closeAvRecorderModal());
    }

    this.avRecorderModal.addEventListener('click', (e) => {
      if (e.target === this.avRecorderModal) {
        this.closeAvRecorderModal();
      }
    });

    // Mode segmented pill buttons
    if (this.avModePill) {
      this.avModePill.querySelectorAll('.av-mode-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          const mode = tab.dataset.mode;
          if (mode && mode !== this.avCurrentMode) {
            this.setAvMode(mode);
          }
        });
      });
    }

    // Photo timer toggle pills
    if (this.avPhotoControls) {
      this.avPhotoControls.querySelectorAll('.av-timer-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          this.avPhotoControls.querySelectorAll('.av-timer-pill').forEach(p => p.classList.remove('is-active'));
          pill.classList.add('is-active');
          this.avPhotoTimerSeconds = parseInt(pill.dataset.timer || '0', 10);
        });
      });
    }

    // Mirror toggle
    if (this.avMirrorToggleBtn) {
      this.avMirrorToggleBtn.addEventListener('click', () => {
        this.avIsMirrored = !this.avIsMirrored;
        this.avMirrorToggleBtn.classList.toggle('is-active', this.avIsMirrored);
        if (this.avVideoPreview) {
          this.avVideoPreview.classList.toggle('is-mirrored', this.avIsMirrored);
        }
      });
    }

    // Photo shutter button
    if (this.avShutterBtn) {
      this.avShutterBtn.addEventListener('click', () => this.handlePhotoShutter());
    }

    // Video record button
    if (this.avRecordVideoBtn) {
      this.avRecordVideoBtn.addEventListener('click', () => this.toggleVideoRecording());
    }

    // Audio record button
    if (this.avRecordAudioBtn) {
      this.avRecordAudioBtn.addEventListener('click', () => this.toggleAudioRecording());
    }

    // Screen preflight start button
    if (this.avStartScreenSelectBtn) {
      this.avStartScreenSelectBtn.addEventListener('click', () => this.startScreenCapture());
    }

    // Stop screen recording button
    if (this.avStopScreenBtn) {
      this.avStopScreenBtn.addEventListener('click', () => this.stopScreenRecording());
    }

    // Permission retry button
    if (this.avPermissionRetryBtn) {
      this.avPermissionRetryBtn.addEventListener('click', () => this.setAvMode(this.avCurrentMode));
    }

    // Review stage: Retake & Save
    if (this.avRetakeBtn) {
      this.avRetakeBtn.addEventListener('click', () => this.retakeCapturedMedia());
    }

    if (this.avSaveMediaBtn) {
      this.avSaveMediaBtn.addEventListener('click', () => this.saveCapturedMedia());
    }
  }

  openAvRecorderModal(mode = 'photo') {
    this.closeAllPopovers();
    if (!this.avRecorderModal) return;

    this.avRecorderModal.hidden = false;
    this.setAvMode(mode);
  }

  closeAvRecorderModal() {
    this._pendingIconCallback = null;
    this.stopAnyRecording(false);
    this.stopActiveMediaStreams();
    this.cleanupAudioContext();
    this.cleanupRecordingTimer();
    this.cleanupCountdown();

    if (this.avCapturedPreviewUrl) {
      URL.revokeObjectURL(this.avCapturedPreviewUrl);
      this.avCapturedPreviewUrl = null;
    }
    this.avCapturedBlob = null;
    this.avCapturedType = null;

    if (this.avRecorderModal) {
      this.avRecorderModal.hidden = true;
    }
  }

  async setAvMode(mode) {
    this.stopAnyRecording(false);
    this.stopActiveMediaStreams();
    this.cleanupAudioContext();
    this.cleanupRecordingTimer();
    this.cleanupCountdown();

    if (this.avCapturedPreviewUrl) {
      URL.revokeObjectURL(this.avCapturedPreviewUrl);
      this.avCapturedPreviewUrl = null;
    }
    this.avCapturedBlob = null;
    this.avCapturedType = null;

    this.avCurrentMode = mode;

    // Update segmented pill active state
    if (this.avModePill) {
      this.avModePill.querySelectorAll('.av-mode-tab').forEach(tab => {
        tab.classList.toggle('is-active', tab.dataset.mode === mode);
      });
    }

    // Show/hide dock controls
    if (this.avPhotoControls) this.avPhotoControls.hidden = (mode !== 'photo');
    if (this.avVideoControls) this.avVideoControls.hidden = (mode !== 'video');
    if (this.avAudioControls) this.avAudioControls.hidden = (mode !== 'audio');
    if (this.avScreenControls) this.avScreenControls.hidden = (mode !== 'screen');
    if (this.avReviewControls) this.avReviewControls.hidden = true;

    // Reset stages
    if (this.avCaptureView) this.avCaptureView.hidden = false;
    if (this.avReviewView) this.avReviewView.hidden = true;
    if (this.avReviewMediaWrap) this.avReviewMediaWrap.innerHTML = '';
    if (this.avPermissionError) this.avPermissionError.hidden = true;
    if (this.avRecordingBadge) this.avRecordingBadge.hidden = true;
    if (this.avCountdownOverlay) this.avCountdownOverlay.hidden = true;

    // Reset record buttons
    if (this.avRecordVideoBtn) this.avRecordVideoBtn.classList.remove('is-recording');
    if (this.avRecordAudioBtn) this.avRecordAudioBtn.classList.remove('is-recording');
    if (this.avStopScreenBtn) this.avStopScreenBtn.hidden = true;

    if (mode === 'photo') {
      if (this.avVideoPreview) {
        this.avVideoPreview.hidden = false;
        this.avVideoPreview.classList.toggle('is-mirrored', this.avIsMirrored);
      }
      if (this.avAudioWaveform) this.avAudioWaveform.hidden = true;
      if (this.avScreenPreflight) this.avScreenPreflight.hidden = true;
      await this.startMediaStream({
        video: { width: { ideal: 1920 }, height: { ideal: 1080 }, facingMode: 'user' },
        audio: false
      });
    } else if (mode === 'video') {
      if (this.avVideoPreview) {
        this.avVideoPreview.hidden = false;
        this.avVideoPreview.classList.toggle('is-mirrored', this.avIsMirrored);
      }
      if (this.avAudioWaveform) this.avAudioWaveform.hidden = true;
      if (this.avScreenPreflight) this.avScreenPreflight.hidden = true;
      await this.startMediaStream({
        video: { width: { ideal: 1920 }, height: { ideal: 1080 }, facingMode: 'user' },
        audio: true
      });
    } else if (mode === 'audio') {
      if (this.avVideoPreview) this.avVideoPreview.hidden = true;
      if (this.avAudioWaveform) this.avAudioWaveform.hidden = false;
      if (this.avScreenPreflight) this.avScreenPreflight.hidden = true;
      await this.startMediaStream({ video: false, audio: true }, true);
    } else if (mode === 'screen') {
      if (this.avVideoPreview) this.avVideoPreview.hidden = true;
      if (this.avAudioWaveform) this.avAudioWaveform.hidden = true;
      if (this.avScreenPreflight) this.avScreenPreflight.hidden = false;
    }
  }

  async startMediaStream(constraints, isAudioWaveform = false) {
    try {
      this.stopActiveMediaStreams();
      if (this.avPermissionError) this.avPermissionError.hidden = true;

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.avActiveStream = stream;

      if (!isAudioWaveform && this.avVideoPreview) {
        this.avVideoPreview.srcObject = stream;
        try {
          await this.avVideoPreview.play();
        } catch (e) {
          // Autoplay policy fallback
        }
      }

      if (isAudioWaveform) {
        this.setupAudioWaveform(stream);
      }
    } catch (err) {
      console.warn('[AVStudio] Media permission failed:', err);
      this.showPermissionError(err);
    }
  }

  stopActiveMediaStreams() {
    if (this.avActiveStream) {
      try {
        this.avActiveStream.getTracks().forEach(t => t.stop());
      } catch (e) { }
      this.avActiveStream = null;
    }
    if (this.avVideoPreview) {
      this.avVideoPreview.srcObject = null;
    }
  }

  showPermissionError(err) {
    if (!this.avPermissionError) return;
    this.avPermissionError.hidden = false;
    if (this.avVideoPreview) this.avVideoPreview.hidden = true;
    if (this.avAudioWaveform) this.avAudioWaveform.hidden = true;
    if (this.avScreenPreflight) this.avScreenPreflight.hidden = true;

    if (this.avPermissionErrorTitle) {
      this.avPermissionErrorTitle.textContent = 'Hardware Access Required';
    }
    if (this.avPermissionErrorDesc) {
      this.avPermissionErrorDesc.textContent = err?.name === 'NotAllowedError'
        ? 'Access was denied. Please allow camera and microphone permissions in your browser address bar.'
        : `Could not connect to media device: ${err?.message || 'Check if another app is using the device.'}`;
    }
  }

  setupAudioWaveform(stream) {
    this.cleanupAudioContext();
    if (!this.avAudioWaveform) return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.avAudioContext = new AudioCtx();
      const source = this.avAudioContext.createMediaStreamSource(stream);
      this.avAudioAnalyser = this.avAudioContext.createAnalyser();
      this.avAudioAnalyser.fftSize = 128;
      this.avAudioAnalyser.smoothingTimeConstant = 0.8;
      source.connect(this.avAudioAnalyser);

      const canvas = this.avAudioWaveform;
      const ctx = canvas.getContext('2d');
      const bufferLength = this.avAudioAnalyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const draw = () => {
        if (!this.avAudioAnalyser) return;
        this.avWaveformAnimFrame = requestAnimationFrame(draw);

        const width = canvas.width = canvas.offsetWidth || 440;
        const height = canvas.height = canvas.offsetHeight || 140;

        this.avAudioAnalyser.getByteFrequencyData(dataArray);

        ctx.clearRect(0, 0, width, height);

        // Center line
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(0, height / 2 - 1, width, 2);

        const barCount = 36;
        const barWidth = Math.max(3, (width / barCount) - 4);
        const step = Math.floor(bufferLength / barCount) || 1;

        for (let i = 0; i < barCount; i++) {
          const val = dataArray[i * step] || 0;
          const percent = val / 255;
          const barHeight = Math.max(4, percent * (height * 0.82));
          const x = i * (barWidth + 4) + 6;
          const y = (height - barHeight) / 2;

          // Gradient from hot pink #ff4081 to #de3163
          const grad = ctx.createLinearGradient(x, y, x, y + barHeight);
          grad.addColorStop(0, '#ff4081');
          grad.addColorStop(1, '#de3163');

          ctx.fillStyle = grad;
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(x, y, barWidth, barHeight, 4);
          } else {
            ctx.rect(x, y, barWidth, barHeight);
          }
          ctx.fill();
        }
      };

      draw();
    } catch (e) {
      console.warn('[AVStudio] Audio waveform setup failed:', e);
    }
  }

  cleanupAudioContext() {
    if (this.avWaveformAnimFrame) {
      cancelAnimationFrame(this.avWaveformAnimFrame);
      this.avWaveformAnimFrame = null;
    }
    if (this.avAudioContext && this.avAudioContext.state !== 'closed') {
      try {
        this.avAudioContext.close();
      } catch (e) { }
      this.avAudioContext = null;
    }
    this.avAudioAnalyser = null;
  }

  getBestSupportedMime(kind = 'video') {
    if (typeof MediaRecorder === 'undefined') return '';
    if (kind === 'audio') {
      const audioTypes = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg;codecs=opus'
      ];
      return audioTypes.find(t => MediaRecorder.isTypeSupported(t)) || '';
    }
    const videoTypes = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4'
    ];
    return videoTypes.find(t => MediaRecorder.isTypeSupported(t)) || '';
  }

  handlePhotoShutter() {
    if (!this.avActiveStream || !this.avVideoPreview) return;

    if (this.avPhotoTimerSeconds > 0) {
      this.startCountdown(this.avPhotoTimerSeconds, () => {
        this.snapPhoto();
      });
    } else {
      this.snapPhoto();
    }
  }

  startCountdown(seconds, callback) {
    if (!this.avCountdownOverlay || !this.avCountdownNumber) {
      callback();
      return;
    }

    this.cleanupCountdown();
    let current = seconds;
    this.avCountdownNumber.textContent = current;
    this.avCountdownOverlay.hidden = false;

    this.avCountdownInterval = setInterval(() => {
      current--;
      if (current <= 0) {
        this.cleanupCountdown();
        callback();
      } else {
        this.avCountdownNumber.textContent = current;
      }
    }, 1000);
  }

  cleanupCountdown() {
    if (this.avCountdownInterval) {
      clearInterval(this.avCountdownInterval);
      this.avCountdownInterval = null;
    }
    if (this.avCountdownOverlay) {
      this.avCountdownOverlay.hidden = true;
    }
  }

  snapPhoto() {
    if (!this.avVideoPreview) return;
    const video = this.avVideoPreview;

    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (this.avIsMirrored) {
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, width, height);

    canvas.toBlob((blob) => {
      if (blob) {
        this.showReviewScreen('photo', blob);
      }
    }, 'image/jpeg', 0.92);
  }

  toggleVideoRecording() {
    if (this.avMediaRecorder && this.avMediaRecorder.state === 'recording') {
      this.stopVideoRecording();
    } else {
      this.startVideoRecording();
    }
  }

  startVideoRecording() {
    if (!this.avActiveStream) return;

    const mime = this.getBestSupportedMime('video');
    this.avRecordedChunks = [];

    try {
      this.avMediaRecorder = new MediaRecorder(this.avActiveStream, mime ? { mimeType: mime } : undefined);
      this.avMediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          this.avRecordedChunks.push(e.data);
        }
      };
      this.avMediaRecorder.onstop = () => {
        const finalBlob = new Blob(this.avRecordedChunks, { type: mime || 'video/webm' });
        this.showReviewScreen('video', finalBlob);
      };

      this.avMediaRecorder.start(250);
      if (this.avRecordVideoBtn) this.avRecordVideoBtn.classList.add('is-recording');
      this.startRecordingTimer(15 * 60, () => this.stopVideoRecording());
    } catch (e) {
      console.error('[AVStudio] Failed to start video recording:', e);
      this.showToast('Could not start video recording');
    }
  }

  stopVideoRecording() {
    this.cleanupRecordingTimer();
    if (this.avRecordVideoBtn) this.avRecordVideoBtn.classList.remove('is-recording');
    if (this.avMediaRecorder && this.avMediaRecorder.state !== 'inactive') {
      this.avMediaRecorder.stop();
    }
  }

  toggleAudioRecording() {
    if (this.avMediaRecorder && this.avMediaRecorder.state === 'recording') {
      this.stopAudioRecording();
    } else {
      this.startAudioRecording();
    }
  }

  startAudioRecording() {
    if (!this.avActiveStream) return;

    const mime = this.getBestSupportedMime('audio');
    this.avRecordedChunks = [];

    try {
      this.avMediaRecorder = new MediaRecorder(this.avActiveStream, mime ? { mimeType: mime } : undefined);
      this.avMediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          this.avRecordedChunks.push(e.data);
        }
      };
      this.avMediaRecorder.onstop = () => {
        const finalBlob = new Blob(this.avRecordedChunks, { type: mime || 'audio/webm' });
        this.showReviewScreen('audio', finalBlob);
      };

      this.avMediaRecorder.start(250);
      if (this.avRecordAudioBtn) this.avRecordAudioBtn.classList.add('is-recording');
      this.startRecordingTimer(15 * 60, () => this.stopAudioRecording());
    } catch (e) {
      console.error('[AVStudio] Failed to start audio recording:', e);
      this.showToast('Could not start audio recording');
    }
  }

  stopAudioRecording() {
    this.cleanupRecordingTimer();
    if (this.avRecordAudioBtn) this.avRecordAudioBtn.classList.remove('is-recording');
    if (this.avMediaRecorder && this.avMediaRecorder.state !== 'inactive') {
      this.avMediaRecorder.stop();
    }
  }

  async startScreenCapture() {
    try {
      this.stopActiveMediaStreams();
      const withMic = this.avScreenMicCheckbox?.checked ?? true;

      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' },
        audio: true
      });

      let finalStream = displayStream;

      if (withMic) {
        try {
          const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const combinedTracks = [
            ...displayStream.getVideoTracks(),
            ...displayStream.getAudioTracks(),
            ...micStream.getAudioTracks()
          ];
          finalStream = new MediaStream(combinedTracks);
        } catch (micErr) {
          console.warn('[AVStudio] Optional mic capture denied, continuing with screen only');
        }
      }

      this.avActiveStream = finalStream;

      if (this.avVideoPreview) {
        this.avVideoPreview.srcObject = finalStream;
        this.avVideoPreview.classList.remove('is-mirrored');
        this.avVideoPreview.hidden = false;
        try { await this.avVideoPreview.play(); } catch (e) { }
      }

      if (this.avScreenPreflight) this.avScreenPreflight.hidden = true;
      if (this.avStopScreenBtn) this.avStopScreenBtn.hidden = false;

      // Handle user clicking native browser "Stop sharing" bar
      const videoTrack = displayStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.onended = () => {
          this.stopScreenRecording();
        };
      }

      // Automatically begin recording screen stream
      const mime = this.getBestSupportedMime('video');
      this.avRecordedChunks = [];
      this.avMediaRecorder = new MediaRecorder(finalStream, mime ? { mimeType: mime } : undefined);
      this.avMediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          this.avRecordedChunks.push(e.data);
        }
      };
      this.avMediaRecorder.onstop = () => {
        const finalBlob = new Blob(this.avRecordedChunks, { type: mime || 'video/webm' });
        this.showReviewScreen('screen', finalBlob);
      };
      this.avMediaRecorder.start(250);
      this.startRecordingTimer(15 * 60, () => this.stopScreenRecording());
    } catch (err) {
      console.warn('[AVStudio] Display capture cancelled or failed:', err);
      if (this.avScreenPreflight) this.avScreenPreflight.hidden = false;
    }
  }

  stopScreenRecording() {
    this.cleanupRecordingTimer();
    if (this.avStopScreenBtn) this.avStopScreenBtn.hidden = true;
    if (this.avMediaRecorder && this.avMediaRecorder.state !== 'inactive') {
      this.avMediaRecorder.stop();
    }
  }

  stopAnyRecording(triggerReview = true) {
    this.cleanupRecordingTimer();
    if (this.avMediaRecorder && this.avMediaRecorder.state !== 'inactive') {
      if (!triggerReview) {
        this.avMediaRecorder.ondataavailable = null;
        this.avMediaRecorder.onstop = null;
      }
      try {
        this.avMediaRecorder.stop();
      } catch (e) { }
      this.avMediaRecorder = null;
    }
  }

  startRecordingTimer(maxSeconds, onMaxReached) {
    this.cleanupRecordingTimer();
    this.avRecordingSeconds = 0;
    if (this.avRecordingBadge) this.avRecordingBadge.hidden = false;
    if (this.avRecordingTimerText) this.avRecordingTimerText.textContent = '00:00';

    this.avRecordingInterval = setInterval(() => {
      this.avRecordingSeconds++;
      const mins = String(Math.floor(this.avRecordingSeconds / 60)).padStart(2, '0');
      const secs = String(this.avRecordingSeconds % 60).padStart(2, '0');
      if (this.avRecordingTimerText) {
        this.avRecordingTimerText.textContent = `${mins}:${secs}`;
      }
      if (this.avRecordingSeconds >= maxSeconds) {
        this.cleanupRecordingTimer();
        if (onMaxReached) onMaxReached();
      }
    }, 1000);
  }

  cleanupRecordingTimer() {
    if (this.avRecordingInterval) {
      clearInterval(this.avRecordingInterval);
      this.avRecordingInterval = null;
    }
    if (this.avRecordingBadge) {
      this.avRecordingBadge.hidden = true;
    }
    this.avRecordingSeconds = 0;
  }

  showReviewScreen(type, blob) {
    this.stopActiveMediaStreams();
    this.cleanupAudioContext();
    this.cleanupRecordingTimer();
    this.cleanupCountdown();

    this.avCapturedBlob = blob;
    this.avCapturedType = type;

    if (this.avCapturedPreviewUrl) {
      URL.revokeObjectURL(this.avCapturedPreviewUrl);
    }
    this.avCapturedPreviewUrl = URL.createObjectURL(blob);

    if (this.avCaptureView) this.avCaptureView.hidden = true;
    if (this.avReviewView) this.avReviewView.hidden = false;

    // Hide all mode dock controls, reveal review dock controls
    if (this.avPhotoControls) this.avPhotoControls.hidden = true;
    if (this.avVideoControls) this.avVideoControls.hidden = true;
    if (this.avAudioControls) this.avAudioControls.hidden = true;
    if (this.avScreenControls) this.avScreenControls.hidden = true;
    if (this.avReviewControls) this.avReviewControls.hidden = false;

    if (this.avReviewMediaWrap) {
      this.avReviewMediaWrap.innerHTML = '';
      if (type === 'photo') {
        const img = document.createElement('img');
        img.src = this.avCapturedPreviewUrl;
        img.alt = 'Captured photo';
        this.avReviewMediaWrap.appendChild(img);
      } else if (type === 'video' || type === 'screen') {
        const video = document.createElement('video');
        video.src = this.avCapturedPreviewUrl;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        this.avReviewMediaWrap.appendChild(video);
      } else if (type === 'audio') {
        const audioWrap = document.createElement('div');
        audioWrap.className = 'av-audio-review-card';
        audioWrap.innerHTML = `
          <div class="av-audio-icon-wrap">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" stroke-width="2"/><line x1="8" y1="23" x2="16" y2="23" stroke="currentColor" stroke-width="2"/></svg>
          </div>
          <h4>Audio Reflection Ready</h4>
          <audio src="${this.sanitizeUrl(this.avCapturedPreviewUrl)}" controls autoplay></audio>
        `;
        this.avReviewMediaWrap.appendChild(audioWrap);
      }
    }
  }

  retakeCapturedMedia() {
    if (this.avCapturedPreviewUrl) {
      URL.revokeObjectURL(this.avCapturedPreviewUrl);
      this.avCapturedPreviewUrl = null;
    }
    this.avCapturedBlob = null;
    this.setAvMode(this.avCurrentMode);
  }

  async saveCapturedMedia() {
    if (!this.avCapturedBlob) return;
    const type = this.avCapturedType;
    const blob = this.avCapturedBlob;

    if (this.avSaveMediaBtn) {
      this.avSaveMediaBtn.disabled = true;
      this.avSaveMediaBtn.textContent = 'Saving...';
    }
    this.showToast('Attaching media...');

    try {
      let ext = 'webm';
      let mediaType = 'video';
      let category = 'Video Recording';

      if (type === 'photo') {
        ext = 'jpg';
        mediaType = 'image';
        category = 'Camera Snapshot';
      } else if (type === 'audio') {
        ext = 'webm';
        mediaType = 'audio';
        category = 'Audio Reflection';
      } else if (type === 'screen') {
        ext = 'webm';
        mediaType = 'video';
        category = 'Screen Recording';
      }

      const filename = `${type}_${Date.now()}.${ext}`;
      let uploaded = null;
      const r2Auth = this.getR2AuthContext();

      if (this._pendingIconCallback && mediaType === 'image') {
        const iconCallback = this._pendingIconCallback;
        this._pendingIconCallback = null;
        const iconUrl = await this.uploadBoardIconToR2(blob, filename);
        this.closeAvRecorderModal();
        if (iconUrl) iconCallback(iconUrl);
        return;
      }

      if (window.padlesR2) {
        uploaded = await window.padlesR2.uploadMedia(blob, {
          type: mediaType,
          filename: filename,
          boardId: r2Auth.boardId,
          userId: r2Auth.userId,
          authToken: r2Auth.authToken,
          category: 'board'
        });
      } else {
        const localUrl = URL.createObjectURL(blob);
        uploaded = {
          url: localUrl,
          thumbnailUrl: mediaType === 'image' ? localUrl : '',
          storageId: 'att_' + Date.now(),
          key: null
        };
      }

      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const attachment = {
        type: mediaType,
        category: category,
        provider: 'Padles Studio',
        title: `${category} (${timeStr})`,
        url: uploaded.url,
        key: uploaded.key || null,
        storageId: uploaded.storageId,
        thumbnailUrl: uploaded.thumbnailUrl || (mediaType === 'image' ? uploaded.url : ''),
        size: blob.size,
        mimeType: blob.type || (mediaType === 'image' ? 'image/jpeg' : (mediaType === 'audio' ? 'audio/webm' : 'video/webm'))
      };

      if (!this.activeDraftId && !this.editingCardId) {
        this.openComposer(this.state.sections[0]?.id);
      }

      this.composerState.attachment = attachment;
      if (this.activeDraftId) {
        const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
        if (draft) draft.attachment = attachment;
      }
      if (this.editingCardId) {
        const card = this.findCardById(this.editingCardId);
        if (card) {
          card.attachment = attachment;
          card.type = mediaType;
        }
      }

      this.updateAttachmentPreviewUI();
      this.syncActiveDraftFromInputs();
      this.saveState();
      this.closeAvRecorderModal();
      this.showToast(`${category} attached!`);
    } catch (err) {
      console.error('[AVStudio] Failed to save media:', err);
      this.showToast('Failed to save media: ' + (err.message || 'Unknown error'));
    } finally {
      if (this.avSaveMediaBtn) {
        this.avSaveMediaBtn.disabled = false;
        this.avSaveMediaBtn.textContent = 'Save & Attach';
      }
    }
  }

  /* ========================================================================
     Drawing Whiteboard Modal (Padlet Parity)
     ======================================================================== */

  initDrawModal() {
    if (!this.drawModal) return;

    if (this.drawModalCloseBtn) {
      this.drawModalCloseBtn.addEventListener('click', () => this.closeDrawModal());
    }

    this.drawModal.addEventListener('click', (e) => {
      if (e.target === this.drawModal) {
        this.closeDrawModal();
      }
    });

    // Tool selector: Pen, Highlighter, Eraser
    if (this.drawToolbar) {
      this.drawToolbar.querySelectorAll('.draw-tool-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.drawToolbar.querySelectorAll('.draw-tool-btn').forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          this.drawCurrentTool = btn.dataset.tool || 'pen';
        });
      });

      // Stroke size selector
      this.drawToolbar.querySelectorAll('.draw-size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.drawToolbar.querySelectorAll('.draw-size-btn').forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          this.drawStrokeSize = parseInt(btn.dataset.size || '3', 10);
        });
      });

      // Swatches
      this.drawToolbar.querySelectorAll('.draw-color-swatch').forEach(btn => {
        btn.addEventListener('click', () => {
          this.drawToolbar.querySelectorAll('.draw-color-swatch').forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          this.drawStrokeColor = btn.dataset.color || '#000000';
          if (this.drawCurrentTool === 'eraser') {
            const penBtn = this.drawToolbar.querySelector('.draw-tool-btn[data-tool="pen"]');
            if (penBtn) penBtn.click();
          }
        });
      });
    }

    // Action buttons
    if (this.drawUndoBtn) this.drawUndoBtn.addEventListener('click', () => this.undoDraw());
    if (this.drawRedoBtn) this.drawRedoBtn.addEventListener('click', () => this.redoDraw());
    if (this.drawClearBtn) this.drawClearBtn.addEventListener('click', () => this.clearDrawCanvas());
    if (this.drawBgToggleBtn) this.drawBgToggleBtn.addEventListener('click', () => this.toggleDrawBackground());
    if (this.drawSaveBtn) this.drawSaveBtn.addEventListener('click', () => this.saveDrawMedia());

    // Canvas drawing interaction via Pointer Events
    if (this.drawCanvas) {
      this.drawCanvas.addEventListener('pointerdown', (e) => this.handleDrawPointerDown(e));
      this.drawCanvas.addEventListener('pointermove', (e) => this.handleDrawPointerMove(e));
      this.drawCanvas.addEventListener('pointerup', () => this.handleDrawPointerUp());
      this.drawCanvas.addEventListener('pointercancel', () => this.handleDrawPointerUp());
    }

    // Window resize observer for canvas
    window.addEventListener('resize', () => {
      if (this.drawModal && !this.drawModal.hidden) {
        this.resizeDrawCanvas(false);
      }
    });
  }

  openDrawModal() {
    this.closeAllPopovers();
    if (!this.drawModal) return;

    this.drawModal.hidden = false;
    setTimeout(() => {
      this.resizeDrawCanvas(true);
    }, 50);
  }

  closeDrawModal() {
    this._pendingIconCallback = null;
    if (this.drawModal) {
      this.drawModal.hidden = true;
    }
  }

  resizeDrawCanvas(isInit = false) {
    if (!this.drawCanvas || !this.drawStageContainer) return;

    const width = this.drawStageContainer.clientWidth || 800;
    const height = this.drawStageContainer.clientHeight || 540;

    let previousData = null;
    if (!isInit && this.drawCanvas.width > 0 && this.drawCanvas.height > 0) {
      try {
        const ctx = this.drawCanvas.getContext('2d');
        previousData = ctx.getImageData(0, 0, this.drawCanvas.width, this.drawCanvas.height);
      } catch (e) { }
    }

    this.drawCanvas.width = width;
    this.drawCanvas.height = height;

    const ctx = this.drawCanvas.getContext('2d');
    if (previousData) {
      ctx.putImageData(previousData, 0, 0);
    } else if (isInit) {
      this.clearDrawCanvas(true);
      this.drawUndoStack = [];
      this.drawRedoStack = [];
      this.updateDrawUndoRedoButtons();
    }
  }

  pushDrawUndoState() {
    if (!this.drawCanvas) return;
    try {
      const ctx = this.drawCanvas.getContext('2d');
      const data = ctx.getImageData(0, 0, this.drawCanvas.width, this.drawCanvas.height);
      this.drawUndoStack.push(data);
      if (this.drawUndoStack.length > 30) this.drawUndoStack.shift();
      this.drawRedoStack = [];
      this.updateDrawUndoRedoButtons();
    } catch (e) { }
  }

  undoDraw() {
    if (this.drawUndoStack.length === 0 || !this.drawCanvas) return;
    const ctx = this.drawCanvas.getContext('2d');
    const current = ctx.getImageData(0, 0, this.drawCanvas.width, this.drawCanvas.height);
    this.drawRedoStack.push(current);

    const prev = this.drawUndoStack.pop();
    ctx.putImageData(prev, 0, 0);
    this.updateDrawUndoRedoButtons();
  }

  redoDraw() {
    if (this.drawRedoStack.length === 0 || !this.drawCanvas) return;
    const ctx = this.drawCanvas.getContext('2d');
    const current = ctx.getImageData(0, 0, this.drawCanvas.width, this.drawCanvas.height);
    this.drawUndoStack.push(current);

    const next = this.drawRedoStack.pop();
    ctx.putImageData(next, 0, 0);
    this.updateDrawUndoRedoButtons();
  }

  updateDrawUndoRedoButtons() {
    if (this.drawUndoBtn) this.drawUndoBtn.disabled = this.drawUndoStack.length === 0;
    if (this.drawRedoBtn) this.drawRedoBtn.disabled = this.drawRedoStack.length === 0;
  }

  clearDrawCanvas(skipPush = false) {
    if (!this.drawCanvas) return;
    if (!skipPush) this.pushDrawUndoState();
    const ctx = this.drawCanvas.getContext('2d');
    ctx.clearRect(0, 0, this.drawCanvas.width, this.drawCanvas.height);
    if (!skipPush) this.updateDrawUndoRedoButtons();
  }

  toggleDrawBackground() {
    this.drawIsDarkBg = !this.drawIsDarkBg;
    if (this.drawStageContainer) {
      this.drawStageContainer.classList.toggle('is-dark-bg', this.drawIsDarkBg);
    }
  }

  handleDrawPointerDown(e) {
    if (!this.drawCanvas) return;
    this.drawCanvas.setPointerCapture(e.pointerId);
    const rect = this.drawCanvas.getBoundingClientRect();
    this.drawLastX = e.clientX - rect.left;
    this.drawLastY = e.clientY - rect.top;
    this.isDrawing = true;
    this.pushDrawUndoState();

    const ctx = this.drawCanvas.getContext('2d');
    ctx.beginPath();
    ctx.arc(this.drawLastX, this.drawLastY, this.drawStrokeSize / 2, 0, Math.PI * 2);
    if (this.drawCurrentTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fill();
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = this.drawCurrentTool === 'highlighter' ? this.hexToRgba(this.drawStrokeColor, 0.4) : this.drawStrokeColor;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(this.drawLastX, this.drawLastY);
  }

  handleDrawPointerMove(e) {
    if (!this.isDrawing || !this.drawCanvas) return;
    const rect = this.drawCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = this.drawCanvas.getContext('2d');

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (this.drawCurrentTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = this.drawStrokeSize * 2.8;
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else if (this.drawCurrentTool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = this.drawStrokeSize * 2.5;
      ctx.strokeStyle = this.hexToRgba(this.drawStrokeColor, 0.35);
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = this.drawStrokeSize;
      ctx.strokeStyle = this.drawStrokeColor;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    this.drawLastX = x;
    this.drawLastY = y;
  }

  handleDrawPointerUp() {
    this.isDrawing = false;
    if (this.drawCanvas) {
      const ctx = this.drawCanvas.getContext('2d');
      ctx.beginPath();
    }
  }

  hexToRgba(hex, alpha = 1) {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c.split('').map(x => x + x).join('');
    const num = parseInt(c, 16);
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
  }

  async saveDrawMedia() {
    if (!this.drawCanvas) return;

    if (this.drawSaveBtn) {
      this.drawSaveBtn.disabled = true;
      this.drawSaveBtn.textContent = 'Saving...';
    }
    this.showToast('Saving drawing...');

    try {
      // Create offscreen canvas with solid background (white or dark)
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = this.drawCanvas.width;
      exportCanvas.height = this.drawCanvas.height;
      const ctx = exportCanvas.getContext('2d');

      ctx.fillStyle = this.drawIsDarkBg ? '#1e2022' : '#ffffff';
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
      ctx.drawImage(this.drawCanvas, 0, 0);

      const blob = await new Promise(resolve => exportCanvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Could not export canvas to blob');

      const filename = `drawing_${Date.now()}.png`;
      let uploaded = null;
      const r2Auth = this.getR2AuthContext();

      if (this._pendingIconCallback) {
        const iconCallback = this._pendingIconCallback;
        this._pendingIconCallback = null;
        const iconUrl = await this.uploadBoardIconToR2(blob, filename);
        this.closeDrawModal();
        if (iconUrl) iconCallback(iconUrl);
        return;
      }

      if (window.padlesR2) {
        uploaded = await window.padlesR2.uploadMedia(blob, {
          type: 'drawing',
          filename: filename,
          boardId: r2Auth.boardId,
          userId: r2Auth.userId,
          authToken: r2Auth.authToken,
          category: 'board'
        });
      } else {
        const localUrl = URL.createObjectURL(blob);
        uploaded = {
          url: localUrl,
          thumbnailUrl: localUrl,
          storageId: 'att_' + Date.now(),
          key: null
        };
      }

      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const attachment = {
        type: 'drawing',
        category: 'Drawing',
        provider: 'Padles Whiteboard',
        title: `Whiteboard Sketch (${timeStr})`,
        url: uploaded.url,
        key: uploaded.key || null,
        storageId: uploaded.storageId,
        thumbnailUrl: uploaded.thumbnailUrl || uploaded.url,
        size: blob.size,
        mimeType: 'image/png'
      };

      if (!this.activeDraftId && !this.editingCardId) {
        this.openComposer(this.state.sections[0]?.id);
      }

      this.composerState.attachment = attachment;
      if (this.activeDraftId) {
        const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
        if (draft) draft.attachment = attachment;
      }
      if (this.editingCardId) {
        const card = this.findCardById(this.editingCardId);
        if (card) {
          card.attachment = attachment;
          card.type = 'drawing';
        }
      }

      this.updateAttachmentPreviewUI();
      this.syncActiveDraftFromInputs();
      this.saveState();
      this.closeDrawModal();
      this.showToast('Drawing attached!');
    } catch (err) {
      console.error('[Draw] Save failed:', err);
      this.showToast('Failed to save drawing');
    } finally {
      if (this.drawSaveBtn) {
        this.drawSaveBtn.disabled = false;
        this.drawSaveBtn.textContent = 'Save & Attach';
      }
    }
  }

  /* ========================================================================
     Interactive Poll Modal (Padlet Parity)
     ======================================================================== */

  initPollModal() {
    if (!this.pollModal) return;

    if (this.pollModalCloseBtn) {
      this.pollModalCloseBtn.addEventListener('click', () => this.closePollModal());
    }

    this.pollModal.addEventListener('click', (e) => {
      if (e.target === this.pollModal) {
        this.closePollModal();
      }
    });

    if (this.pollAddOptionBtn) {
      this.pollAddOptionBtn.addEventListener('click', () => this.appendPollOptionRow());
    }

    if (this.pollSaveBtn) {
      this.pollSaveBtn.addEventListener('click', () => this.savePollModal());
    }
  }

  openPollModal() {
    this.closeAllPopovers();
    if (!this.pollModal) return;

    if (this.pollQuestionInput) this.pollQuestionInput.value = '';
    if (this.pollMultipleChoiceToggle) this.pollMultipleChoiceToggle.checked = false;
    if (this.pollOptionsList) {
      this.pollOptionsList.innerHTML = '';
      this.appendPollOptionRow('Yes');
      this.appendPollOptionRow('No');
    }

    this.pollModal.hidden = false;
    setTimeout(() => this.pollQuestionInput?.focus(), 50);
  }

  closePollModal() {
    if (this.pollModal) {
      this.pollModal.hidden = true;
    }
  }

  appendPollOptionRow(initialText = '') {
    if (!this.pollOptionsList) return;
    const count = this.pollOptionsList.querySelectorAll('.poll-option-row').length + 1;
    if (count > 10) {
      this.showToast('Maximum 10 poll options allowed');
      return;
    }

    const row = document.createElement('div');
    row.className = 'poll-option-row';
    row.innerHTML = `
      <input type="text" class="poll-input" placeholder="Option ${count}" value="${this.escapeHtml(initialText)}" maxlength="100" />
      <button type="button" class="poll-option-remove-btn" title="Remove option">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    `;

    const rmBtn = row.querySelector('.poll-option-remove-btn');
    rmBtn.addEventListener('click', () => {
      if (this.pollOptionsList.querySelectorAll('.poll-option-row').length <= 2) {
        this.showToast('Polls require at least 2 options');
        return;
      }
      row.remove();
    });

    this.pollOptionsList.appendChild(row);
  }

  savePollModal() {
    const question = (this.pollQuestionInput?.value || '').trim();
    if (!question) {
      this.showToast('Please enter a poll question');
      this.pollQuestionInput?.focus();
      return;
    }

    const optionInputs = this.pollOptionsList?.querySelectorAll('input.poll-input') || [];
    const validOptions = [];
    optionInputs.forEach(inp => {
      const val = inp.value.trim();
      if (val) validOptions.push(val);
    });

    if (validOptions.length < 2) {
      this.showToast('Please provide at least 2 options for your poll');
      return;
    }

    const options = validOptions.map((text, idx) => ({
      id: `opt_${Date.now()}_${idx}`,
      text: text,
      votes: 0
    }));

    const allowMultiple = this.pollMultipleChoiceToggle?.checked ?? false;

    const attachment = {
      type: 'poll',
      provider: 'Padles Poll',
      category: 'Poll',
      title: question,
      question: question,
      allowMultiple: allowMultiple,
      totalVotes: 0,
      options: options
    };

    if (!this.activeDraftId && !this.editingCardId) {
      this.openComposer(this.state.sections[0]?.id);
    }

    this.composerState.attachment = attachment;
    if (this.activeDraftId) {
      const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
      if (draft) draft.attachment = attachment;
    }
    if (this.editingCardId) {
      const card = this.findCardById(this.editingCardId);
      if (card) {
        card.attachment = attachment;
        card.type = 'poll';
      }
    }

    this.updateAttachmentPreviewUI();
    this.syncActiveDraftFromInputs();
    this.saveState();
    this.closePollModal();
    this.showToast('Poll created and attached!');
  }

  voteOnPoll(cardId, optionId) {
    if (!this.requireAuth('vote on polls')) return;
    const card = this.findCardById(cardId);
    if (!card || !card.attachment || card.attachment.type !== 'poll') return;

    const poll = card.attachment;
    const storageKey = `padles_voted_${cardId}`;
    let votedList = [];
    try {
      votedList = JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch (e) {
      votedList = [];
    }

    if (!poll.allowMultiple) {
      if (votedList.includes(optionId)) {
        // Toggle off vote
        votedList = [];
        const opt = poll.options.find(o => o.id === optionId);
        if (opt && opt.votes > 0) opt.votes--;
      } else {
        // Remove previous vote if any
        votedList.forEach(prevId => {
          const prev = poll.options.find(o => o.id === prevId);
          if (prev && prev.votes > 0) prev.votes--;
        });
        votedList = [optionId];
        const opt = poll.options.find(o => o.id === optionId);
        if (opt) opt.votes = (opt.votes || 0) + 1;
      }
    } else {
      if (votedList.includes(optionId)) {
        votedList = votedList.filter(id => id !== optionId);
        const opt = poll.options.find(o => o.id === optionId);
        if (opt && opt.votes > 0) opt.votes--;
      } else {
        votedList.push(optionId);
        const opt = poll.options.find(o => o.id === optionId);
        if (opt) opt.votes = (opt.votes || 0) + 1;
      }
    }

    poll.totalVotes = poll.options.reduce((sum, o) => sum + (o.votes || 0), 0);
    localStorage.setItem(storageKey, JSON.stringify(votedList));
    this.saveState();
    this.updateCardElement(cardId);

    if (this.activeDetailCardId === cardId) {
      this.openCardDetailModal(cardId);
    }
  }

  /* ========================================================================
     Location Map Picker Modal (Padlet Parity)
     ======================================================================== */

  initLocationModal() {
    if (!this.locationModal) return;

    if (this.locationModalCloseBtn) {
      this.locationModalCloseBtn.addEventListener('click', () => this.closeLocationModal());
    }

    this.locationModal.addEventListener('click', (e) => {
      if (e.target === this.locationModal) {
        this.closeLocationModal();
      }
    });

    if (this.locationSearchInput) {
      this.locationSearchInput.addEventListener('input', (e) => {
        const q = e.target.value.trim();
        clearTimeout(this.locationSearchTimeout);
        this.locationSearchTimeout = setTimeout(() => {
          this.handleLocationSearch(q);
        }, 400);
      });

      this.locationSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const firstResult = this.locationResultsDropdown?.querySelector('.location-result-item');
          if (firstResult) firstResult.click();
        }
      });
    }

    if (this.locationSaveBtn) {
      this.locationSaveBtn.addEventListener('click', () => this.saveLocationMedia());
    }
  }

  openLocationModal() {
    this.closeAllPopovers();
    if (!this.locationModal) return;

    if (this.locationSearchInput) this.locationSearchInput.value = '';
    if (this.locationResultsDropdown) {
      this.locationResultsDropdown.innerHTML = '';
      this.locationResultsDropdown.hidden = true;
    }

    // Default to MIT, Cambridge MA (Physics Audio Reflections)
    this.setLocation({
      title: 'Massachusetts Institute of Technology, Cambridge, MA',
      lat: 42.3601,
      lon: -71.0942
    });

    this.locationModal.hidden = false;
    setTimeout(() => this.locationSearchInput?.focus(), 50);
  }

  closeLocationModal() {
    if (this.locationModal) {
      this.locationModal.hidden = true;
    }
  }

  async handleLocationSearch(query) {
    if (!query || query.length < 3) {
      if (this.locationResultsDropdown) this.locationResultsDropdown.hidden = true;
      return;
    }

    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(query)}`;
      const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
      const items = await res.json();

      if (!this.locationResultsDropdown) return;
      this.locationResultsDropdown.innerHTML = '';

      if (!items || items.length === 0) {
        this.locationResultsDropdown.innerHTML = '<div style="padding:12px;color:#6b7280;font-size:13px;text-align:center;">No locations found</div>';
        this.locationResultsDropdown.hidden = false;
        return;
      }

      items.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'location-result-item';
        btn.textContent = item.display_name;
        btn.addEventListener('click', () => {
          this.setLocation({
            title: item.display_name,
            lat: parseFloat(item.lat),
            lon: parseFloat(item.lon)
          });
          this.locationResultsDropdown.hidden = true;
          if (this.locationSearchInput) this.locationSearchInput.value = item.display_name;
        });
        this.locationResultsDropdown.appendChild(btn);
      });

      this.locationResultsDropdown.hidden = false;
    } catch (err) {
      console.warn('[Location] Geocoding request failed:', err);
    }
  }

  setLocation(loc) {
    this.selectedLocation = loc;
    if (this.locationPinLabel) {
      this.locationPinLabel.textContent = loc.title;
    }
    if (this.locationMapFrame) {
      const delta = 0.008;
      const bbox = `${loc.lon - delta}%2C${loc.lat - delta}%2C${loc.lon + delta}%2C${loc.lat + delta}`;
      this.locationMapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${loc.lat}%2C${loc.lon}`;
    }
    if (this.locationSaveBtn) {
      this.locationSaveBtn.disabled = false;
    }
  }

  saveLocationMedia() {
    if (!this.selectedLocation) return;
    const loc = this.selectedLocation;

    const delta = 0.008;
    const bbox = `${loc.lon - delta}%2C${loc.lat - delta}%2C${loc.lon + delta}%2C${loc.lat + delta}`;
    const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${loc.lat}%2C${loc.lon}`;
    const mapUrl = `https://www.openstreetmap.org/?mlat=${loc.lat}&mlon=${loc.lon}#map=16/${loc.lat}/${loc.lon}`;

    const attachment = {
      type: 'location',
      provider: 'OpenStreetMap',
      category: 'Location',
      title: loc.title,
      latitude: loc.lat,
      longitude: loc.lon,
      mapUrl: mapUrl,
      embedUrl: embedUrl
    };

    if (!this.activeDraftId && !this.editingCardId) {
      this.openComposer(this.state.sections[0]?.id);
    }

    this.composerState.attachment = attachment;
    if (this.activeDraftId) {
      const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
      if (draft) draft.attachment = attachment;
    }
    if (this.editingCardId) {
      const card = this.findCardById(this.editingCardId);
      if (card) {
        card.attachment = attachment;
        card.type = 'location';
      }
    }

    this.updateAttachmentPreviewUI();
    this.syncActiveDraftFromInputs();
    this.saveState();
    this.closeLocationModal();
    this.showToast('Location attached!');
  }

  /* ========================================================================
     Link Attachment Modal (Padlet Parity)
     ======================================================================== */

  initLinkModal() {
    if (!this.linkModal) return;

    if (this.linkModalCloseBtn) {
      this.linkModalCloseBtn.addEventListener('click', () => this.closeLinkModal());
    }

    this.linkModal.addEventListener('click', (e) => {
      if (e.target === this.linkModal) {
        this.closeLinkModal();
      }
    });

    if (this.linkModalUrlInput) {
      this.linkModalUrlInput.addEventListener('input', () => {
        this.handleLinkUrlInput(this.linkModalUrlInput.value.trim());
      });

      this.linkModalUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.saveLinkModal();
        }
      });
    }

    if (this.linkModalPasteBtn) {
      this.linkModalPasteBtn.addEventListener('click', async () => {
        try {
          const text = await navigator.clipboard.readText();
          if (text && this.linkModalUrlInput) {
            this.linkModalUrlInput.value = text;
            this.handleLinkUrlInput(text.trim());
          }
        } catch (e) {
          this.showToast('Unable to read clipboard');
        }
      });
    }

    if (this.linkModalSubmitBtn) {
      this.linkModalSubmitBtn.addEventListener('click', () => this.saveLinkModal());
    }
  }

  handleLinkUrlInput(val) {
    const valid = this.isValidUrl(val);
    if (this.linkModalSubmitBtn) {
      this.linkModalSubmitBtn.disabled = !valid;
    }
    if (valid) {
      try {
        const u = new URL(val);
        if (this.linkModalPreviewBox) this.linkModalPreviewBox.hidden = false;
        if (this.linkPreviewHost) this.linkPreviewHost.textContent = u.hostname;
        if (this.linkPreviewTitle) this.linkPreviewTitle.textContent = val;
      } catch (e) { }
    } else {
      if (this.linkModalPreviewBox) this.linkModalPreviewBox.hidden = true;
    }
  }

  openLinkModal(defaultUrl = '') {
    this.closeAllPopovers();
    if (!this.linkModal) return;

    if (this.linkModalUrlInput) {
      this.linkModalUrlInput.value = defaultUrl;
    }
    this.handleLinkUrlInput(defaultUrl);
    this.linkModal.hidden = false;
    setTimeout(() => this.linkModalUrlInput?.focus(), 50);
  }

  closeLinkModal() {
    if (this.linkModal) {
      this.linkModal.hidden = true;
    }
  }

  saveLinkModal() {
    const val = (this.linkModalUrlInput?.value || '').trim();
    if (!this.isValidUrl(val)) {
      this.showToast('Please enter a valid URL (e.g. https://example.com)');
      this.linkModalUrlInput?.focus();
      return;
    }

    try {
      const u = new URL(val);
      const domain = u.hostname;
      const attachment = {
        type: 'link',
        provider: domain,
        category: 'Link',
        title: val,
        domain: domain,
        thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
        url: val
      };

      if (!this.activeDraftId && !this.editingCardId) {
        this.openComposer(this.state.sections[0]?.id);
      }

      this.composerState.attachment = attachment;
      if (this.activeDraftId) {
        const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
        if (draft) draft.attachment = attachment;
      }
      if (this.editingCardId) {
        const card = this.findCardById(this.editingCardId);
        if (card) {
          card.attachment = attachment;
          card.type = 'link';
        }
      }

      this.updateAttachmentPreviewUI();
      this.syncActiveDraftFromInputs();
      this.saveState();
      this.closeLinkModal();
      this.showToast(`Link attached: ${domain}`);
    } catch (e) {
      this.showToast('Invalid URL format');
    }
  }

  /* ========================================================================
     AI Art Generator Modal (Padlet "I can't draw" Parity)
     ======================================================================== */

  initAiArtModal() {
    if (!this.aiArtModal) return;

    if (this.aiArtModalCloseBtn) {
      this.aiArtModalCloseBtn.addEventListener('click', () => this.closeAiArtModal());
    }

    this.aiArtModal.addEventListener('click', (e) => {
      if (e.target === this.aiArtModal) {
        this.closeAiArtModal();
      }
    });

    if (this.aiArtStylesList) {
      this.aiArtStylesList.querySelectorAll('.ai-art-style-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          this.aiArtStylesList.querySelectorAll('.ai-art-style-chip').forEach(c => c.classList.remove('is-selected'));
          chip.classList.add('is-selected');
          this.selectedAiStyle = chip.dataset.style || 'Photo';
        });
      });
    }

    if (this.aiArtExamplesList) {
      this.aiArtExamplesList.querySelectorAll('.ai-art-example-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (this.aiArtPromptInput) {
            this.aiArtPromptInput.value = btn.dataset.prompt || '';
            this.aiArtPromptInput.focus();
          }
        });
      });
    }

    if (this.aiArtModalGenerateBtn) {
      this.aiArtModalGenerateBtn.addEventListener('click', () => this.generateAiArt());
    }

    if (this.aiArtPromptInput) {
      this.aiArtPromptInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          this.generateAiArt();
        }
      });
    }

    if (this.aiArtRegenerateBtn) {
      this.aiArtRegenerateBtn.addEventListener('click', () => this.generateAiArt(true));
    }

    if (this.aiArtAttachBtn) {
      this.aiArtAttachBtn.addEventListener('click', () => this.attachAiArt());
    }
  }

  openAiArtModal(defaultPrompt = '') {
    this.closeAllPopovers();
    if (!this.aiArtModal) return;

    if (this.aiArtPromptInput) {
      this.aiArtPromptInput.value = defaultPrompt || (this.aiArtPromptInput.value || '');
    }
    if (this.aiArtResultWrap) this.aiArtResultWrap.hidden = true;
    if (this.aiArtLoadingShimmer) this.aiArtLoadingShimmer.hidden = true;
    if (this.aiArtPreviewStage) this.aiArtPreviewStage.hidden = true;

    this.aiArtModal.hidden = false;
    setTimeout(() => this.aiArtPromptInput?.focus(), 50);
  }

  closeAiArtModal() {
    if (this.aiArtModal) {
      this.aiArtModal.hidden = true;
    }
  }

  async generateAiArt(isRerun = false) {
    const promptText = (this.aiArtPromptInput?.value || '').trim();
    if (!promptText) {
      this.showToast('Please describe what you want AI to draw');
      this.aiArtPromptInput?.focus();
      return;
    }

    const style = this.selectedAiStyle || 'Photo';
    if (this.aiArtResultWrap) this.aiArtResultWrap.hidden = false;
    if (this.aiArtLoadingShimmer) this.aiArtLoadingShimmer.hidden = false;
    if (this.aiArtPreviewStage) this.aiArtPreviewStage.hidden = true;
    if (this.aiArtModalGenerateBtn) this.aiArtModalGenerateBtn.disabled = true;

    const fullPrompt = `${promptText}, ${style} style`;
    const baseSeed = Date.now() % 1000000;
    const variants = [0, 1, 2, 3].map((idx) => {
      const seed = baseSeed + idx * 73;
      return `https://image.pollinations.ai/prompt/${encodeURIComponent(fullPrompt)}?width=768&height=768&seed=${seed}&nologo=true`;
    });

    const selectVariant = (chosenUrl) => {
      if (this.aiArtResultImg) {
        this.aiArtResultImg.src = chosenUrl;
      }
      this.currentAiArtAttachment = {
        type: 'image',
        provider: `AI Image (${style})`,
        category: 'AI Art',
        title: promptText,
        domain: 'image.pollinations.ai',
        thumbnailUrl: chosenUrl,
        url: chosenUrl,
        prompt: promptText,
        style: style
      };
    };

    // Preload primary image cleanly before revealing stage
    await new Promise((resolve) => {
      const probe = new Image();
      const timer = setTimeout(resolve, 6000);
      probe.onload = () => { clearTimeout(timer); resolve(); };
      probe.onerror = () => { clearTimeout(timer); resolve(); };
      probe.src = variants[0];
    });

    selectVariant(variants[0]);

    if (this.aiArtPreviewStage) {
      let gridEl = this.aiArtPreviewStage.querySelector('#aiArtVariantsGrid');
      if (!gridEl) {
        gridEl = document.createElement('div');
        gridEl.id = 'aiArtVariantsGrid';
        gridEl.className = 'ai-art-variants-grid';
        const actionsBar = this.aiArtPreviewStage.querySelector('.ai-art-actions-bar');
        this.aiArtPreviewStage.insertBefore(gridEl, actionsBar || null);
      }
      gridEl.innerHTML = '';
      variants.forEach((url, idx) => {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = `ai-art-variant-btn ${idx === 0 ? 'active' : ''}`;
        thumbBtn.innerHTML = `<img src="${url}" alt="AI variation ${idx + 1}" />`;
        thumbBtn.addEventListener('click', () => {
          gridEl.querySelectorAll('.ai-art-variant-btn').forEach(b => b.classList.remove('active'));
          thumbBtn.classList.add('active');
          selectVariant(url);
        });
        gridEl.appendChild(thumbBtn);
      });
    }

    if (this.aiArtLoadingShimmer) this.aiArtLoadingShimmer.hidden = true;
    if (this.aiArtPreviewStage) this.aiArtPreviewStage.hidden = false;
    if (this.aiArtModalGenerateBtn) this.aiArtModalGenerateBtn.disabled = false;
  }

  attachAiArt() {
    if (!this.currentAiArtAttachment) return;
    const attachment = this.currentAiArtAttachment;

    if (!this.activeDraftId && !this.editingCardId) {
      this.openComposer(this.state.sections[0]?.id);
    }

    this.composerState.attachment = attachment;
    if (this.activeDraftId) {
      const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
      if (draft) draft.attachment = attachment;
    }
    if (this.editingCardId) {
      const card = this.findCardById(this.editingCardId);
      if (card) {
        card.attachment = attachment;
        card.type = 'image';
      }
    }

    this.updateAttachmentPreviewUI();
    this.syncActiveDraftFromInputs();
    this.saveState();
    this.closeAiArtModal();
    this.showToast('AI artwork attached to post!');
  }

  /* ========================================================================
     Custom Field Schema Builder (Blueprint Section 6.2)
     ======================================================================== */

  initCustomFieldBuilder() {
    if (!this.customFieldBuilderModal) return;

    if (this.backCustomFieldBtn) {
      this.backCustomFieldBtn.addEventListener('click', () => {
        this.closeCustomFieldBuilder();
        this.openPostFieldsModal();
      });
    }

    if (this.closeCustomFieldModalBtn) {
      this.closeCustomFieldModalBtn.addEventListener('click', () => this.closeCustomFieldBuilder());
    }

    if (this.cancelCustomFieldBtn) {
      this.cancelCustomFieldBtn.addEventListener('click', () => this.closeCustomFieldBuilder());
    }

    if (this.customFieldTypeSelect) {
      this.customFieldTypeSelect.addEventListener('change', () => this.renderCustomFieldTypeOptions());
    }

    if (this.saveCustomFieldBtn) {
      this.saveCustomFieldBtn.addEventListener('click', () => this.saveCustomField());
    }

    this.customFieldBuilderModal.addEventListener('click', (e) => {
      if (e.target === this.customFieldBuilderModal) {
        this.closeCustomFieldBuilder();
      }
    });

    this.renderCustomFieldsList();
  }

  openCustomFieldBuilder() {
    if (this.postFieldsModal) this.postFieldsModal.hidden = true;
    if (!this.customFieldBuilderModal) return;

    if (this.customFieldNameInput) this.customFieldNameInput.value = '';
    if (this.customFieldTypeSelect) this.customFieldTypeSelect.value = 'rating';
    if (this.customFieldRequiredToggle) this.customFieldRequiredToggle.checked = false;

    this.renderCustomFieldTypeOptions();
    this.customFieldBuilderModal.hidden = false;
    setTimeout(() => this.customFieldNameInput?.focus(), 50);
  }

  closeCustomFieldBuilder() {
    if (this.customFieldBuilderModal) {
      this.customFieldBuilderModal.hidden = true;
    }
  }

  renderCustomFieldTypeOptions() {
    if (!this.customFieldTypeOptions || !this.customFieldTypeSelect) return;
    const type = this.customFieldTypeSelect.value;
    let html = '';

    switch (type) {
      case 'rating':
        html = `
          <label class="builder-label">Maximum rating stars</label>
          <select id="cfOptMaxRating" class="builder-select">
            <option value="5" selected>5 Stars (★★★★★)</option>
            <option value="10">10 Stars</option>
          </select>
        `;
        break;
      case 'score':
        html = `
          <label class="builder-label">Maximum score scale</label>
          <input type="number" id="cfOptMaxScore" class="builder-input" value="100" min="10" max="1000" />
        `;
        break;
      case 'vote':
        html = `
          <label class="builder-label">Vote configuration</label>
          <select id="cfOptVoteType" class="builder-select">
            <option value="updown" selected>Upvote / downvote</option>
            <option value="uponly">Upvote only</option>
          </select>
        `;
        break;
      case 'select':
        html = `
          <label class="builder-label">Options (comma-separated)</label>
          <input type="text" id="cfOptChoices" class="builder-input" placeholder="Draft, Review, Final" value="Active, In Progress, Completed" />
        `;
        break;
      case 'date':
        html = `
          <label class="builder-label">Display formatting</label>
          <select id="cfOptDateFormat" class="builder-select">
            <option value="friendly" selected>Friendly (Oct 12, 2026)</option>
            <option value="standard">MM/DD/YYYY</option>
            <option value="iso">ISO (YYYY-MM-DD)</option>
          </select>
        `;
        break;
      default:
        html = `<div style="font-size: 12px; color: rgba(255,255,255,0.5);">Standard ${type} field with validation</div>`;
        break;
    }

    this.customFieldTypeOptions.innerHTML = html;
  }

  saveCustomField() {
    const name = this.customFieldNameInput ? this.customFieldNameInput.value.trim() : '';
    if (!name) {
      alert('Please enter a field name.');
      return;
    }

    const type = this.customFieldTypeSelect ? this.customFieldTypeSelect.value : 'text';
    const required = this.customFieldRequiredToggle ? this.customFieldRequiredToggle.checked : false;
    const options = {};

    if (type === 'rating') {
      const el = document.getElementById('cfOptMaxRating');
      options.maxRating = el ? parseInt(el.value, 10) : 5;
    } else if (type === 'score') {
      const el = document.getElementById('cfOptMaxScore');
      options.maxScore = el ? parseInt(el.value, 10) : 100;
    } else if (type === 'select') {
      const el = document.getElementById('cfOptChoices');
      options.choices = el ? el.value.split(',').map(s => s.trim()).filter(Boolean) : [];
    }

    const newField = {
      id: 'cf-' + Date.now(),
      name,
      type,
      required,
      options
    };

    if (!this.state.customFields) this.state.customFields = [];
    this.state.customFields.push(newField);
    this.saveState();

    this.closeCustomFieldBuilder();
    this.openPostFieldsModal();
    this.renderCustomFieldsList();
    if (this.activeDraftId) {
      const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
      if (draft) this.renderComposerCustomFields(draft);
    }
    this.showToast(`Custom field "${name}" created!`);
  }

  deleteCustomField(fieldId) {
    this.state.customFields = (this.state.customFields || []).filter(f => f.id !== fieldId);
    this.saveState();
    this.renderCustomFieldsList();
    if (this.activeDraftId) {
      const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
      if (draft) this.renderComposerCustomFields(draft);
    }
    this.renderBoard();
    this.showToast('Custom field removed');
  }

  renderCustomFieldsList() {
    if (!this.customFieldsList) return;
    this.customFieldsList.innerHTML = '';
    const fields = this.state.customFields || [];

    if (fields.length === 0) {
      this.customFieldsList.innerHTML = '<div style="font-size: 13px; color: rgba(255,255,255,0.4); padding: 4px 0 8px 4px;">No custom fields created yet.</div>';
      return;
    }

    fields.forEach(f => {
      const row = document.createElement('div');
      row.className = 'field-item-row custom-field-row';
      row.innerHTML = `
        <div class="custom-field-row-left">
          <span class="field-label">${this.escapeHtml(f.name)}</span>
          <span class="custom-field-type-badge">${this.escapeHtml(f.type)}</span>
        </div>
        <button type="button" class="custom-field-del-btn" title="Delete custom field">&times;</button>
      `;

      row.querySelector('.custom-field-del-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        this.deleteCustomField(f.id);
      });

      this.customFieldsList.appendChild(row);
    });
  }

  renderComposerCustomFields(draft) {
    if (!this.composerCustomFieldsArea) return;
    this.composerCustomFieldsArea.innerHTML = '';
    const fields = this.state.customFields || [];
    if (fields.length === 0) return;

    const values = draft?.customFieldValues || {};

    fields.forEach(f => {
      const row = document.createElement('div');
      row.className = 'composer-cf-row';
      const curVal = values[f.id] !== undefined ? values[f.id] : '';

      let inputHtml = '';
      if (f.type === 'select') {
        const choices = f.options?.choices || ['Option 1', 'Option 2'];
        inputHtml = `
          <select class="composer-cf-input" data-cf-id="${f.id}">
            <option value="">-- Select ${this.escapeHtml(f.name)} --</option>
            ${choices.map(c => `<option value="${this.escapeHtml(c)}" ${curVal === c ? 'selected' : ''}>${this.escapeHtml(c)}</option>`).join('')}
          </select>
        `;
      } else if (f.type === 'rating') {
        const max = f.options?.maxRating || 5;
        inputHtml = `
          <select class="composer-cf-input" data-cf-id="${f.id}">
            <option value="">-- Rate (Stars) --</option>
            ${Array.from({ length: max }, (_, i) => i + 1).map(n => `<option value="${n}" ${String(curVal) === String(n) ? 'selected' : ''}>${'★'.repeat(n)} (${n}/${max})</option>`).join('')}
          </select>
        `;
      } else if (f.type === 'date') {
        inputHtml = `<input type="date" class="composer-cf-input" data-cf-id="${f.id}" value="${this.escapeHtml(curVal)}" />`;
      } else if (f.type === 'score' || f.type === 'number') {
        inputHtml = `<input type="number" class="composer-cf-input" data-cf-id="${f.id}" value="${this.escapeHtml(curVal)}" placeholder="Enter ${this.escapeHtml(f.name)}..." />`;
      } else {
        inputHtml = `<input type="text" class="composer-cf-input" data-cf-id="${f.id}" value="${this.escapeHtml(curVal)}" placeholder="Enter ${this.escapeHtml(f.name)}..." />`;
      }

      row.innerHTML = `
        <label class="composer-cf-label">${this.escapeHtml(f.name)}${f.required ? ' *' : ''}</label>
        ${inputHtml}
      `;

      row.querySelector('[data-cf-id]').addEventListener('input', () => {
        this.syncActiveDraftFromInputs();
      });

      this.composerCustomFieldsArea.appendChild(row);
    });
  }

  updateAttachmentPreviewUI() {
    const att = this.composerState.attachment;
    if (att) {
      const isVideo = att.provider === 'YouTube' || att.category === 'YouTube' || att.type === 'video';
      const hasThumb = !!att.thumbnailUrl;

      let frameHtml = '';
      if (hasThumb) {
        frameHtml = `
          <div class="composer-attachment-media-frame">
            <img src="${this.escapeHtml(att.thumbnailUrl)}" class="composer-attachment-media-thumb" alt="${this.escapeHtml(att.title || att.caption || 'Attachment')}" />
            ${isVideo ? `
              <div class="composer-media-play-btn">
                <svg viewBox="0 0 32 32" height="20" width="20" fill="currentColor"><path d="M7 23.54V8.46c0-2.017 2.152-3.304 3.929-2.349l14.033 7.54c1.873 1.006 1.873 3.692 0 4.698l-14.033 7.54C9.152 26.844 7 25.557 7 23.54"/></svg>
              </div>
              <div class="composer-media-category-badge">${this.escapeHtml(att.provider || att.category || 'YouTube')}</div>
            ` : ''}
            <button type="button" class="remove-attachment-btn" id="removeAttachmentBtn" title="Remove attachment" aria-label="Remove attachment">&times;</button>
          </div>
        `;
      }

      const metaHtml = `
        <div class="attachment-preview-badge">
          <span id="previewTypeBadge">${this.escapeHtml(att.provider || att.category || att.type || 'Media')}</span>
          <span id="previewTitleText">${this.escapeHtml(att.title || att.caption || 'Attachment attached')}</span>
          ${!hasThumb ? `<button type="button" class="remove-attachment-btn" id="removeAttachmentBtn" title="Remove attachment" aria-label="Remove attachment">&times;</button>` : ''}
        </div>
      `;

      if (this.activeAttachmentPreview) {
        this.activeAttachmentPreview.innerHTML = frameHtml + metaHtml;
        this.activeAttachmentPreview.hidden = false;
        this.activeAttachmentPreview.style.display = 'flex';

        // Rebind remove button click
        const rmBtn = this.activeAttachmentPreview.querySelector('#removeAttachmentBtn');
        if (rmBtn) {
          rmBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.composerState.attachment = null;
            if (this.activeDraftId) {
              const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
              if (draft) draft.attachment = null;
            }
            if (this.editingCardId) {
              const card = this.findCardById(this.editingCardId);
              if (card) {
                card.attachment = null;
                card.type = 'text';
              }
            }
            this.updateAttachmentPreviewUI();
            this.syncActiveDraftFromInputs();
            this.saveState();
          });
        }
      }
    } else {
      if (this.activeAttachmentPreview) {
        this.activeAttachmentPreview.innerHTML = '';
        this.activeAttachmentPreview.hidden = true;
        this.activeAttachmentPreview.style.display = 'none';
      }
    }
    this.updatePublishButtonState();
  }

  publishPost() {
    this.publishActiveDraft();
  }

  /* ========================================================================
     Attachment Multi-Tool Toolbar & Hover Interactions
     ======================================================================== */

  initAttachmentToolbar() {
    const cols = document.querySelectorAll('.tool-strip-col');
    const promptTick = document.getElementById('promptBarTick');
    const promptText = document.getElementById('promptBarText');
    const promptShortcut = document.getElementById('promptBarShortcut');

    cols.forEach(col => {
      col.addEventListener('mouseenter', () => {
        const title = col.dataset.title || '';
        const desc = col.dataset.desc || '';
        const shortcut = col.dataset.shortcut || '';

        const TOOL_TEXT_COLORS = {
          upload: '#e11d48',
          camera: '#0284c7',
          ai: '#7c3aed',
          link: '#059669',
          search: '#d97706',
          all: '#4f46e5'
        };
        const activeColor = TOOL_TEXT_COLORS[col.dataset.tool] || '#7c3aed';

        if (promptTick) promptTick.classList.add('is-visible');
        if (promptText) {
          promptText.innerHTML = `<strong style="color: ${activeColor}; font-weight: 700;">${this.escapeHtml(title)}</strong> <span style="color: rgba(255, 255, 255, 0.65); margin-left: 4px;">${this.escapeHtml(desc)}</span>`;
        }
        if (promptShortcut) {
          promptShortcut.textContent = shortcut;
        }
      });

      col.addEventListener('mouseleave', () => {
        if (promptTick) promptTick.classList.remove('is-visible');
        if (promptText) {
          promptText.innerHTML = 'Add an image, video, audio, link, or file.';
        }
        if (promptShortcut) {
          promptShortcut.textContent = '';
        }
      });

      col.addEventListener('click', (e) => {
        e.preventDefault();
        const tool = col.dataset.tool;
        this.handleToolAction(tool);
      });
    });

    // Keyboard Shortcuts: Ctrl+1 through Ctrl+6
    window.addEventListener('keydown', (e) => {
      if (this.activeDraftId && (e.ctrlKey || e.metaKey)) {
        if (e.key === '1') { e.preventDefault(); this.handleToolAction('upload'); }
        else if (e.key === '2') { e.preventDefault(); this.handleToolAction('camera'); }
        else if (e.key === '3') { e.preventDefault(); this.handleToolAction('ai'); }
        else if (e.key === '4') { e.preventDefault(); this.handleToolAction('link'); }
        else if (e.key === '5') { e.preventDefault(); this.handleToolAction('search'); }
        else if (e.key === '6') { e.preventDefault(); this.handleToolAction('all'); }
      }
    });
  }

  handleToolAction(tool) {
    if (tool === 'upload') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*,video/*,audio/*,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.csv,.txt,.md,.zip';
      input.onchange = async (e) => {
        const file = e.target.files[0];
        if (file) {
          const isImg = file.type && file.type.startsWith('image/');
          if (isImg && file.size > 10 * 1024 * 1024) {
            this.showToast('Image uploads must be 10 MB or smaller');
            return;
          }
          const isVideo = file.type && file.type.startsWith('video/');
          const isAudio = file.type && file.type.startsWith('audio/');
          const mediaType = isImg ? 'image' : (isVideo ? 'video' : (isAudio ? 'audio' : 'file'));

          this.showToast(`Attaching ${file.name}...`);
          try {
            let uploaded = null;
            const r2Auth = this.getR2AuthContext();
            if (window.padlesR2) {
              uploaded = await window.padlesR2.uploadMedia(file, {
                type: mediaType,
                filename: file.name,
                boardId: r2Auth.boardId,
                userId: r2Auth.userId,
                authToken: r2Auth.authToken,
                category: 'board'
              });
            } else {
              const localUrl = URL.createObjectURL(file);
              uploaded = { url: localUrl, thumbnailUrl: isImg ? localUrl : '', storageId: 'att_' + Date.now(), key: null };
            }

            this.composerState.attachment = {
              type: mediaType,
              category: 'upload',
              provider: 'Upload',
              title: file.name,
              thumbnailUrl: uploaded.thumbnailUrl || (isImg ? uploaded.url : ''),
              url: uploaded.url,
              key: uploaded.key || null,
              storageId: uploaded.storageId,
              size: file.size,
              mimeType: file.type
            };
            this.updateAttachmentPreviewUI();
            this.showToast(`Attached ${file.name}`);
          } catch (err) {
            console.error('File attach failed:', err);
            this.showToast('Failed to attach file');
          }
        }
      };
      input.click();
    } else if (tool === 'camera') {
      this.openAvRecorderModal('photo');
    } else if (tool === 'ai') {
      this.openAiArtModal();
    } else if (tool === 'link') {
      this.openLinkModal();
    } else if (tool === 'search') {
      this.openSearchModal('all');
    } else if (tool === 'all') {
      this.openAllToolsModal();
    }
  }

  /* ========================================================================
     Search & Multi-Tool Attachment Modal
     ======================================================================== */

  openSearchModal(toolType = 'images') {
    const normalized = toolType === 'video' ? 'youtube' : (toolType === 'all' ? 'images' : toolType);
    this._activeSearchTab = normalized || 'images';

    this.searchAttachmentModal.hidden = false;
    this.searchAttachmentModal.classList.add('is-open');

    const modalBody = this.searchAttachmentModal.querySelector('.submodal-body');
    const searchRow = modalBody?.querySelector('.submodal-search-row');
    if (modalBody && searchRow && !modalBody.querySelector('.search-modal-tabs')) {
      const tabsBar = document.createElement('div');
      tabsBar.className = 'search-modal-tabs';
      tabsBar.innerHTML = `
        <button type="button" class="search-modal-tab-btn" data-search-tab="images">Images</button>
        <button type="button" class="search-modal-tab-btn" data-search-tab="gif">GIFs</button>
        <button type="button" class="search-modal-tab-btn" data-search-tab="youtube">YouTube</button>
        <button type="button" class="search-modal-tab-btn" data-search-tab="web">Web</button>
      `;
      modalBody.insertBefore(tabsBar, searchRow);
      tabsBar.querySelectorAll('.search-modal-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          this.setSearchModalTab(btn.dataset.searchTab);
        });
      });
    }

    this.setSearchModalTab(this._activeSearchTab);
    this.mediaQueryInput.value = '';
    this.mediaQueryInput.focus();
  }

  setSearchModalTab(tab) {
    this._activeSearchTab = tab || 'images';
    const placeholders = {
      images: 'Search Wikimedia Commons images...',
      gif: 'Search GIFs or paste a .gif URL...',
      youtube: 'Paste a YouTube URL (youtube.com / youtu.be) or search topic...',
      web: 'Search Wikipedia articles or paste a URL...'
    };
    if (this.mediaQueryInput) {
      this.mediaQueryInput.placeholder = placeholders[this._activeSearchTab] || 'Search...';
    }
    this.searchAttachmentModal?.querySelectorAll('.search-modal-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.searchTab === this._activeSearchTab);
    });

    const currentQ = (this.mediaQueryInput?.value || '').trim();
    if (this._activeSearchTab === 'youtube' && !currentQ) {
      this.mediaSearchResults.innerHTML = `
        <div class="search-empty-hint">
          Paste any <code>youtube.com/watch?v=...</code> or <code>youtu.be/...</code> link above to embed the video directly, or type a topic to search YouTube.
        </div>
      `;
      return;
    }
    this.performMediaSearch(currentQ || 'physics', this._activeSearchTab);
  }

  closeSearchModal() {
    this.searchAttachmentModal.hidden = true;
    this.searchAttachmentModal.classList.remove('is-open');
  }

  extractYouTubeVideoId(rawUrl) {
    try {
      const u = new URL(rawUrl.trim());
      if (u.hostname.includes('youtu.be')) {
        const seg = u.pathname.split('/').filter(Boolean)[0];
        return seg && /^[a-zA-Z0-9_-]{6,15}$/.test(seg) ? seg : null;
      }
      if (u.hostname.includes('youtube.com')) {
        if (u.searchParams.get('v')) return u.searchParams.get('v');
        const parts = u.pathname.split('/').filter(Boolean);
        if ((parts[0] === 'embed' || parts[0] === 'shorts') && parts[1]) return parts[1];
      }
    } catch {
      return null;
    }
    return null;
  }

  async performMediaSearch(query, toolType = this._activeSearchTab || 'images') {
    const q = (query || '').trim();
    if (!q) return;
    const tab = toolType || 'images';
    this.mediaSearchResults.innerHTML = '<div style="grid-column: span 2; text-align: center; color: #888; padding: 18px;">Searching...</div>';

    // Direct URL paste support for YouTube / GIF / Web
    if (q.startsWith('http://') || q.startsWith('https://')) {
      const ytId = this.extractYouTubeVideoId(q);
      if (ytId) {
        let title = 'YouTube Video';
        let thumb = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
        try {
          const oembed = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(q)}&format=json`);
          if (oembed.ok) {
            const info = await oembed.json();
            if (info.title) title = info.title;
            if (info.thumbnail_url) thumb = info.thumbnail_url;
          }
        } catch { /* fallback title/thumb */ }

        this.composerState.attachment = {
          type: 'youtube',
          provider: 'YouTube',
          videoId: ytId,
          title,
          url: q,
          embedUrl: `https://www.youtube.com/embed/${ytId}`,
          thumbnailUrl: thumb
        };
        this.updateAttachmentPreviewUI();
        this.updatePublishButtonState();
        this.closeSearchModal();
        this.showToast('YouTube video attached!');
        return;
      }

      if (tab === 'gif' || /\.gif(\?|$)/i.test(q) || tab === 'images') {
        try {
          const parsed = new URL(q);
          this.composerState.attachment = {
            type: 'image',
            provider: tab === 'gif' ? 'GIF' : 'Image URL',
            title: parsed.pathname.split('/').pop() || 'Image',
            url: parsed.href,
            thumbnailUrl: parsed.href
          };
          this.updateAttachmentPreviewUI();
          this.updatePublishButtonState();
          this.closeSearchModal();
          this.showToast('Image attached!');
          return;
        } catch { /* fall through */ }
      }

      try {
        const parsed = new URL(q);
        this.composerState.attachment = {
          type: 'link',
          provider: 'Web Link',
          title: parsed.hostname,
          domain: parsed.hostname,
          url: parsed.href
        };
        this.updateAttachmentPreviewUI();
        this.updatePublishButtonState();
        this.closeSearchModal();
        this.showToast('Link attached!');
        return;
      } catch { /* fall through */ }
    }

    if (tab === 'youtube') {
      const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
      this.mediaSearchResults.innerHTML = `
        <div class="search-empty-hint">
          <p style="margin:0 0 10px 0;">Paste a <strong>YouTube video URL</strong> into the search box above to embed it directly on your card.</p>
          <a href="${ytSearchUrl}" target="_blank" rel="noopener noreferrer" class="btn-submodal-search" style="display:inline-block; text-decoration:none;">Open "${this.escapeHtml(q)}" on YouTube ↗</a>
        </div>
      `;
      return;
    }

    if (tab === 'web') {
      try {
        const res = await fetch(`https://en.wikipedia.org/w/api.php?action=opensearch&limit=8&namespace=0&format=json&origin=*&search=${encodeURIComponent(q)}`);
        const data = await res.json();
        const titles = Array.isArray(data?.[1]) ? data[1] : [];
        const descs = Array.isArray(data?.[2]) ? data[2] : [];
        const urls = Array.isArray(data?.[3]) ? data[3] : [];

        this.mediaSearchResults.innerHTML = '';
        if (titles.length === 0) {
          this.mediaSearchResults.innerHTML = '<div style="grid-column: span 2; text-align: center; color: #888;">No web articles found.</div>';
          return;
        }

        titles.forEach((title, idx) => {
          const url = urls[idx];
          const desc = descs[idx] || 'en.wikipedia.org';
          const item = document.createElement('div');
          item.className = 'media-result-item web-result-item';
          item.innerHTML = `
            <div class="web-result-domain">en.wikipedia.org</div>
            <div class="media-result-title">${this.escapeHtml(title)}</div>
            <div class="web-result-desc">${this.escapeHtml(desc)}</div>
          `;
          item.addEventListener('click', () => {
            this.composerState.attachment = {
              type: 'link',
              provider: 'Web Search',
              title,
              caption: desc,
              url,
              domain: 'en.wikipedia.org'
            };
            this.updateAttachmentPreviewUI();
            this.updatePublishButtonState();
            this.closeSearchModal();
            this.showToast('Web article attached!');
          });
          this.mediaSearchResults.appendChild(item);
        });
      } catch (err) {
        this.mediaSearchResults.innerHTML = '<div style="grid-column: span 2; text-align: center; color: #ef4444;">Web search unavailable right now.</div>';
      }
      return;
    }

    // Images or GIFs via CORS-safe Wikimedia Commons API
    try {
      const searchQ = tab === 'gif' ? `${q} gif` : q;
      const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|mime&iiurlwidth=400&format=json&origin=*&gsrsearch=${encodeURIComponent(searchQ)}`;
      const res = await fetch(apiUrl);
      const data = await res.json();
      const pages = data?.query?.pages ? Object.values(data.query.pages) : [];

      const valid = pages
        .map(p => {
          const info = p.imageinfo?.[0];
          return {
            title: (p.title || '').replace(/^File:/, ''),
            url: info?.url || '',
            thumb: info?.thumburl || info?.url || '',
            mime: info?.mime || ''
          };
        })
        .filter(item => item.url && /^image\//.test(item.mime))
        .filter(item => tab !== 'gif' || item.mime === 'image/gif' || /\.gif$/i.test(item.url));

      this.mediaSearchResults.innerHTML = '';
      if (valid.length === 0) {
        this.mediaSearchResults.innerHTML = `<div style="grid-column: span 2; text-align: center; color: #888;">No ${tab === 'gif' ? 'GIFs' : 'images'} found. Try another keyword or paste a direct image URL.</div>`;
        return;
      }

      valid.slice(0, 8).forEach(img => {
        const item = document.createElement('div');
        item.className = 'media-result-item';
        item.innerHTML = `
          <img src="${this.escapeHtml(tab === 'gif' ? img.url : img.thumb)}" class="media-result-thumb" alt="${this.escapeHtml(img.title)}" loading="lazy" />
          <div class="media-result-title">${this.escapeHtml(img.title)}</div>
        `;
        item.addEventListener('click', () => {
          this.composerState.attachment = {
            type: 'image',
            provider: tab === 'gif' ? 'GIF' : 'Wikimedia Commons',
            title: img.title,
            thumbnailUrl: tab === 'gif' ? img.url : img.thumb,
            url: img.url,
            domain: 'commons.wikimedia.org'
          };
          this.updateAttachmentPreviewUI();
          this.updatePublishButtonState();
          this.closeSearchModal();
          this.showToast(tab === 'gif' ? 'GIF attached!' : 'Image attached!');
        });
        this.mediaSearchResults.appendChild(item);
      });
    } catch (err) {
      this.mediaSearchResults.innerHTML = '<div style="grid-column: span 2; text-align: center; color: #ef4444;">Image search failed. Try pasting a direct image URL.</div>';
    }
  }

  async openPadlesBoardPickerModal() {
    let modal = document.getElementById('padlesBoardPickerModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'padlesBoardPickerModal';
      modal.className = 'submodal-backdrop';
      modal.innerHTML = `
        <div class="submodal-dialog tool-picker-modal">
          <div class="submodal-header">
            <h4>Link a Padles Board</h4>
            <button type="button" class="modal-close" id="closePadlesPickerBtn">&times;</button>
          </div>
          <div class="submodal-body">
            <input type="text" id="padlesPickerSearchInput" class="tool-modal-input" placeholder="Search your boards..." autocomplete="off" />
            <div id="padlesPickerList" class="tool-picker-list"></div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector('#closePadlesPickerBtn')?.addEventListener('click', () => { modal.hidden = true; });
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
    }

    const listEl = modal.querySelector('#padlesPickerList');
    const searchEl = modal.querySelector('#padlesPickerSearchInput');
    modal.hidden = false;
    if (searchEl) searchEl.value = '';
    if (listEl) listEl.innerHTML = '<div class="tool-picker-empty">Loading boards...</div>';

    let boards = [];
    try {
      if (this.backend?.listBoards) {
        boards = await this.backend.listBoards('made_by_me');
      } else if (Array.isArray(this.dashboardBoards)) {
        boards = this.dashboardBoards;
      }
    } catch {
      boards = Array.isArray(this.dashboardBoards) ? this.dashboardBoards : [];
    }

    const renderList = (q = '') => {
      const term = q.trim().toLowerCase();
      const filtered = (boards || []).filter(b =>
        !term || String(b.title || '').toLowerCase().includes(term)
      );
      listEl.innerHTML = '';
      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="tool-picker-empty">No boards found.</div>';
        return;
      }
      filtered.forEach(b => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'tool-picker-row';
        row.innerHTML = `
          <span class="tool-picker-row-title">${this.escapeHtml(b.title || 'Untitled Board')}</span>
          <span class="tool-picker-row-sub">${this.escapeHtml(b.author || 'Board')}</span>
        `;
        row.addEventListener('click', () => {
          this.composerState.attachment = {
            type: 'padles',
            provider: 'Padles Board',
            boardId: b.id,
            title: b.title || 'Untitled Board',
            url: this.buildBoardUrl(b.id, b.title || '', b.author || ''),
            domain: window.location.host
          };
          this.updateAttachmentPreviewUI();
          this.updatePublishButtonState();
          modal.hidden = true;
          this.showToast('Padles board linked!');
        });
        listEl.appendChild(row);
      });
    };

    if (searchEl) {
      searchEl.oninput = () => renderList(searchEl.value);
      searchEl.focus();
    }
    renderList('');
  }

  handlePhotoAlbumUpload() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = async (e) => {
      const files = Array.from(e.target.files || []).filter(f => f.type?.startsWith('image/'));
      if (files.length === 0) return;

      const selected = files.slice(0, 10);
      if (files.length > 10) {
        this.showToast('Albums support up to 10 photos — using first 10');
      }

      const items = [];
      this.showToast(`Uploading ${selected.length} photo${selected.length > 1 ? 's' : ''}...`);
      const r2Auth = this.getR2AuthContext();

      for (const file of selected) {
        if (file.size > 10 * 1024 * 1024) {
          this.showToast(`Skipped ${file.name} (> 10 MB)`);
          continue;
        }
        try {
          let uploadedUrl = '';
          if (window.padlesR2 && window.padlesR2.isConfigured() && r2Auth?.authToken) {
            const uploaded = await window.padlesR2.uploadMedia(file, {
              type: 'image',
              filename: file.name,
              boardId: r2Auth.boardId,
              userId: r2Auth.userId,
              authToken: r2Auth.authToken,
              category: 'board'
            });
            uploadedUrl = uploaded.url;
          } else {
            uploadedUrl = URL.createObjectURL(file);
          }
          items.push({ url: uploadedUrl, title: file.name, size: file.size });
        } catch (err) {
          console.warn('Album photo upload failed:', err);
        }
      }

      if (items.length === 0) {
        this.showToast('No photos could be uploaded');
        return;
      }

      this.composerState.attachment = {
        type: 'album',
        provider: 'Photo Album',
        title: `Photo album (${items.length})`,
        thumbnailUrl: items[0].url,
        url: items[0].url,
        items
      };
      this.updateAttachmentPreviewUI();
      this.updatePublishButtonState();
      this.showToast(`Attached ${items.length}-photo album!`);
    };
    input.click();
  }

  openSpotifyModal() {
    let modal = document.getElementById('spotifyToolModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'spotifyToolModal';
      modal.className = 'submodal-backdrop';
      modal.innerHTML = `
        <div class="submodal-dialog tool-picker-modal">
          <div class="submodal-header">
            <h4>Attach Spotify</h4>
            <button type="button" class="modal-close" id="closeSpotifyModalBtn">&times;</button>
          </div>
          <form class="submodal-body" id="spotifyToolForm">
            <label style="font-size:12px; opacity:0.8;">Paste a Spotify track, album, playlist, or podcast episode URL:</label>
            <input type="url" id="spotifyUrlInput" class="tool-modal-input" placeholder="https://open.spotify.com/track/..." required />
            <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:8px;">
              <button type="submit" class="btn-submodal-search">Attach Spotify</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector('#closeSpotifyModalBtn')?.addEventListener('click', () => { modal.hidden = true; });
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
      modal.querySelector('#spotifyToolForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const raw = modal.querySelector('#spotifyUrlInput')?.value?.trim() || '';
        const match = raw.match(/^https?:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode|show)\/([a-zA-Z0-9]+)/i);
        if (!match) {
          this.showToast('Please paste a valid open.spotify.com URL');
          return;
        }
        const kind = match[1].toLowerCase();
        const id = match[2];
        const embedUrl = `https://open.spotify.com/embed/${kind}/${id}`;
        let title = `Spotify ${kind}`;
        try {
          const res = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(raw)}`);
          if (res.ok) {
            const info = await res.json();
            if (info.title) title = info.title;
          }
        } catch { /* fallback title */ }

        this.composerState.attachment = {
          type: 'spotify',
          provider: 'Spotify',
          title,
          url: raw,
          embedUrl
        };
        this.updateAttachmentPreviewUI();
        this.updatePublishButtonState();
        modal.hidden = true;
        this.showToast('Spotify embed attached!');
      });
    }

    const inp = modal.querySelector('#spotifyUrlInput');
    if (inp) inp.value = '';
    modal.hidden = false;
    setTimeout(() => inp?.focus(), 40);
  }

  openAiSpeechModal() {
    if (typeof window.speechSynthesis === 'undefined') {
      this.showToast('Text-to-speech is not supported in this browser');
      return;
    }

    let modal = document.getElementById('aiSpeechToolModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'aiSpeechToolModal';
      modal.className = 'submodal-backdrop';
      modal.innerHTML = `
        <div class="submodal-dialog tool-picker-modal">
          <div class="submodal-header">
            <h4>AI Speech (Text-to-Speech)</h4>
            <button type="button" class="modal-close" id="closeAiSpeechBtn">&times;</button>
          </div>
          <div class="submodal-body">
            <textarea id="aiSpeechTextInput" class="tool-modal-textarea" rows="4" placeholder="Type what you want the board to say..."></textarea>
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
              <select id="aiSpeechVoiceSelect" class="tool-modal-input" style="flex:1; min-width:160px;"></select>
              <label style="font-size:12px; display:flex; align-items:center; gap:6px;">
                Speed <input type="range" id="aiSpeechRateInput" min="0.75" max="1.5" step="0.05" value="1" />
                <span id="aiSpeechRateVal">1.0x</span>
              </label>
            </div>
            <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:8px;">
              <button type="button" id="aiSpeechPreviewBtn" class="ai-art-btn-secondary">Preview</button>
              <button type="button" id="aiSpeechAttachBtn" class="btn-submodal-search">Attach Speech</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const closeFn = () => {
        window.speechSynthesis.cancel();
        modal.hidden = true;
      };
      modal.querySelector('#closeAiSpeechBtn')?.addEventListener('click', closeFn);
      modal.addEventListener('click', (e) => { if (e.target === modal) closeFn(); });

      const rateInput = modal.querySelector('#aiSpeechRateInput');
      const rateVal = modal.querySelector('#aiSpeechRateVal');
      rateInput?.addEventListener('input', () => {
        if (rateVal) rateVal.textContent = `${Number(rateInput.value).toFixed(2).replace(/\.00$/, '.0')}x`;
      });

      modal.querySelector('#aiSpeechPreviewBtn')?.addEventListener('click', () => {
        const text = modal.querySelector('#aiSpeechTextInput')?.value?.trim();
        if (!text) {
          this.showToast('Enter text to preview');
          return;
        }
        const voiceName = modal.querySelector('#aiSpeechVoiceSelect')?.value || '';
        const rate = Number(rateInput?.value) || 1;
        this.speakTextWithVoice(text, voiceName, rate);
      });

      modal.querySelector('#aiSpeechAttachBtn')?.addEventListener('click', () => {
        const text = modal.querySelector('#aiSpeechTextInput')?.value?.trim();
        if (!text) {
          this.showToast('Please enter text for AI speech');
          return;
        }
        const voiceName = modal.querySelector('#aiSpeechVoiceSelect')?.value || '';
        const rate = Number(rateInput?.value) || 1;
        window.speechSynthesis.cancel();
        this.composerState.attachment = {
          type: 'ai-speech',
          provider: 'AI Speech',
          title: text.slice(0, 40) + (text.length > 40 ? '…' : ''),
          text,
          voiceName,
          rate
        };
        this.updateAttachmentPreviewUI();
        this.updatePublishButtonState();
        modal.hidden = true;
        this.showToast('AI Speech attached!');
      });
    }

    const populateVoices = () => {
      const sel = modal.querySelector('#aiSpeechVoiceSelect');
      if (!sel) return;
      const voices = window.speechSynthesis.getVoices() || [];
      sel.innerHTML = '';
      if (voices.length === 0) {
        sel.innerHTML = '<option value="">Default system voice</option>';
        return;
      }
      voices.forEach(v => {
        const opt = document.createElement('option');
        opt.value = v.name;
        opt.textContent = `${v.name} (${v.lang})`;
        sel.appendChild(opt);
      });
    };

    populateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }

    modal.hidden = false;
    setTimeout(() => modal.querySelector('#aiSpeechTextInput')?.focus(), 40);
  }

  speakTextWithVoice(text, voiceName = '', rate = 1, onEnd = null) {
    if (typeof window.speechSynthesis === 'undefined' || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = Math.min(2, Math.max(0.5, Number(rate) || 1));
    if (voiceName) {
      const match = (window.speechSynthesis.getVoices() || []).find(v => v.name === voiceName);
      if (match) utter.voice = match;
    }
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    window.speechSynthesis.speak(utter);
  }

  toggleSpeechPlayback(att, btnEl) {
    if (typeof window.speechSynthesis === 'undefined') {
      this.showToast('Text-to-speech is not supported in this browser');
      return;
    }
    const isPlaying = btnEl.classList.contains('is-playing');
    document.querySelectorAll('.card-speech-play-btn.is-playing').forEach(b => {
      b.classList.remove('is-playing');
      const icon = b.querySelector('.card-speech-play-icon');
      const lbl = b.querySelector('.card-speech-btn-label');
      if (icon) icon.textContent = '▶';
      if (lbl) lbl.textContent = 'Play speech';
    });
    if (isPlaying) {
      window.speechSynthesis.cancel();
      return;
    }
    btnEl.classList.add('is-playing');
    const iconEl = btnEl.querySelector('.card-speech-play-icon');
    const lblEl = btnEl.querySelector('.card-speech-btn-label');
    if (iconEl) iconEl.textContent = '■';
    if (lblEl) lblEl.textContent = 'Stop';

    this.speakTextWithVoice(att.text, att.voiceName, att.rate, () => {
      btnEl.classList.remove('is-playing');
      if (iconEl) iconEl.textContent = '▶';
      if (lblEl) lblEl.textContent = 'Play speech';
    });
  }

  /* ========================================================================
     Global Event Listeners
     ======================================================================== */

  attachEventListeners() {
    // Backdrop click for Centered Edit Post Modal
    if (this.editPostModalOverlay) {
      this.editPostModalOverlay.addEventListener('click', (e) => {
        if (e.target === this.editPostModalOverlay) {
          this.cancelEditPost();
        }
      });
    }

    // Keyboard shortcuts (Escape to dismiss, Cmd/Ctrl+Enter to submit)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.avRecorderModal && !this.avRecorderModal.hidden) {
          this.closeAvRecorderModal();
          return;
        }
        if (this.drawModal && !this.drawModal.hidden) {
          this.closeDrawModal();
          return;
        }
        if (this.pollModal && !this.pollModal.hidden) {
          this.closePollModal();
          return;
        }
        if (this.locationModal && !this.locationModal.hidden) {
          this.closeLocationModal();
          return;
        }
        if (this.editingCardId) {
          this.cancelEditPost();
          return;
        }
        this.closeComposer();
        this.closeSearchModal();
        this.searchOverlay.hidden = true;
        this.searchOverlay.classList.remove('is-open');
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        if (this.editingCardId) {
          e.preventDefault();
          this.saveEditedCard();
        } else if (this.activeDraftId && !this.publishBtn.disabled) {
          e.preventDefault();
          this.publishActiveDraft();
        }
      }
    });

    // Window actions for Post Composer
    document.getElementById('closeModalBtn')?.addEventListener('click', () => this.closeActiveDraft());
    document.getElementById('minimizeModalBtn')?.addEventListener('click', () => this.minimizeActiveDraft());
    document.getElementById('expandModalBtn')?.addEventListener('click', () => this.toggleComposerExpanded());
    document.getElementById('schedulePostBtn')?.addEventListener('click', () => this.openScheduleModal());
    document.getElementById('closeSubmodalBtn')?.addEventListener('click', () => this.closeSearchModal());

    // Drafts Bulk Action Dropdown
    this.dockBulkActionBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.draftsBulkMenu) this.draftsBulkMenu.hidden = !this.draftsBulkMenu.hidden;
    });

    this.bulkPublishAllBtn?.addEventListener('click', () => this.publishAllDrafts());
    this.bulkDeleteAllBtn?.addEventListener('click', () => this.deleteAllDrafts());

    document.addEventListener('click', (e) => {
      if (this.draftsBulkMenu && !this.draftsBulkMenu.hidden && this.dockBulkActionWrapper && !this.dockBulkActionWrapper.contains(e.target)) {
        this.draftsBulkMenu.hidden = true;
      }
      if (this.sectionContextMenu && !this.sectionContextMenu.hidden && !this.sectionContextMenu.contains(e.target)) {
        this.closeSectionContextMenu();
      }
    });

    this.searchAttachmentModal?.addEventListener('click', (e) => {
      if (e.target === this.searchAttachmentModal) this.closeSearchModal();
    });

    // Yellow "+ Post" button opens Composer
    const mainPostBtn = document.getElementById('mainPostBtn');
    if (mainPostBtn) {
      mainPostBtn.addEventListener('click', () => {
        this.createNewDraft(this.state.sections[0]?.id);
      });
      mainPostBtn.addEventListener('mousedown', () => mainPostBtn.classList.add('is-pressed'));
      mainPostBtn.addEventListener('mouseup', () => mainPostBtn.classList.remove('is-pressed'));
      mainPostBtn.addEventListener('mouseleave', () => mainPostBtn.classList.remove('is-pressed'));
      mainPostBtn.addEventListener('touchstart', () => mainPostBtn.classList.add('is-pressed'), { passive: true });
      mainPostBtn.addEventListener('touchend', () => mainPostBtn.classList.remove('is-pressed'), { passive: true });
      mainPostBtn.addEventListener('touchcancel', () => mainPostBtn.classList.remove('is-pressed'), { passive: true });
    }

    // Title & Body typing state for Publish button + live draft auto-save
    const persistDraftOnInput = () => {
      if (this.activeDraftId && !this.editingCardId) {
        this.syncActiveDraftFromInputs();
        this.saveState();
      }
    };
    this.titleInput.addEventListener('input', () => {
      this.updatePublishButtonState();
      persistDraftOnInput();
    });
    this.bodyInput.addEventListener('input', () => {
      this.updatePublishButtonState();
      this.adjustBodyTextareaHeight();
      persistDraftOnInput();
      const scrollArea = document.querySelector('.composer-scroll-area');
      if (scrollArea && scrollArea.scrollHeight > scrollArea.clientHeight) {
        scrollArea.scrollTop = scrollArea.scrollHeight;
      }
    });

    // Publish click
    this.publishBtn.addEventListener('click', () => this.publishActiveDraft());

    // Color Popover toggle (Picture 2)
    document.getElementById('composerPaletteBtn')?.addEventListener('click', (e) => {
      this.toggleColorPopover(e);
    });

    this.colorPickerPill?.addEventListener('click', (e) => {
      this.toggleColorPopover(e);
    });

    // Section Popover toggle (Picture 3)
    this.sectionSelectorPill.addEventListener('click', (e) => {
      this.toggleSectionPopover(e);
    });

    // "New" Section from Popover button (Picture 3)
    if (this.popoverNewSectionBtn) {
      this.popoverNewSectionBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextNum = this.state.sections.length + 1;
        const name = prompt('Section name:', `Section ${nextNum}`);
        if (name && name.trim()) {
          const newSec = {
            id: 'sec-' + Date.now(),
            title: name.trim(),
            cards: []
          };
          this.state.sections.push(newSec);
          this.composerState.selectedSectionId = newSec.id;
          this.saveState();
          this.renderBoard();
          this.updateSectionSelectorUI();
          this.closeAllPopovers();
          this.showToast(`Created & selected ${newSec.title}`);
        }
      });
    }

    // Post Fields Modal toggle & close (Picture 4)
    if (this.composerFieldsBtn) {
      this.composerFieldsBtn.addEventListener('click', (e) => {
        this.openPostFieldsModal(e);
      });
    }

    if (this.closePostFieldsBtn) {
      this.closePostFieldsBtn.addEventListener('click', () => {
        this.closePostFieldsModal();
      });
    }

    if (this.postFieldsModal) {
      this.postFieldsModal.addEventListener('click', (e) => {
        if (e.target === this.postFieldsModal) {
          this.closePostFieldsModal();
        }
      });
    }

    if (this.addCustomFieldBtn) {
      this.addCustomFieldBtn.addEventListener('click', () => {
        this.openCustomFieldBuilder();
      });
    }

    // Draft Undo button listener (Blueprint Section 7.1)
    if (this.draftUndoBtn) {
      this.draftUndoBtn.addEventListener('click', () => {
        this.undoDiscardDraft();
      });
    }

    // Close popovers and menus when clicking outside
    document.addEventListener('click', (e) => {
      if (this.colorSelectPopover && !this.colorSelectPopover.hidden) {
        if (!this.colorPickerPill.contains(e.target) && !this.colorSelectPopover.contains(e.target)) {
          this.colorSelectPopover.hidden = true;
        }
      }
      if (this.sectionSelectPopover && !this.sectionSelectPopover.hidden) {
        if (!this.sectionSelectorPill.contains(e.target) && !this.sectionSelectPopover.contains(e.target)) {
          this.sectionSelectPopover.hidden = true;
        }
      }
      if (this.cardContextMenu && !this.cardContextMenu.hidden) {
        if (!this.cardContextMenu.contains(e.target)) {
          this.closeCardContextMenu();
        }
      }
      if (this.emojiPickerPopover && !this.emojiPickerPopover.hidden) {
        if (!this.emojiPickerPopover.contains(e.target) && !e.target.closest('.reaction-add-btn') && !e.target.closest('.reaction-pill')) {
          this.closeEmojiPicker();
        }
      }
    });

    // Dismiss context menu on right click outside
    document.addEventListener('contextmenu', (e) => {
      if (this.cardContextMenu && !this.cardContextMenu.hidden && !this.cardContextMenu.contains(e.target)) {
        if (!e.target.closest('.padlet-card')) {
          this.closeCardContextMenu();
        }
      }
    });

    // Global Keydown: Escape key and Ctrl+Z Undo
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeSectionContextMenu();
        this.closeCardContextMenu();
        this.closeEmojiPicker();
        this.closeCardDetailModal();
        this.closeScheduleModal();
        this.closeAllToolsModal();
        this.closeCustomFieldBuilder();
        this.closeAllPopovers();
        this.closePostFieldsModal();
        this.closeSearchModal();
        this.closeCloudSettingsModal();
      }

      // Ctrl + Z for Draft Restoration (Blueprint Section 7.1)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z')) {
        const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (tag !== 'input' && tag !== 'textarea') {
          if (this.lastDiscardedDraft) {
            e.preventDefault();
            this.undoDiscardDraft();
          }
        }
      }
    });

    // Remove attachment badge button
    this.removeAttachmentBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.composerState.attachment = null;
      if (this.activeDraftId) {
        const draft = this.state.drafts.find(d => d.id === this.activeDraftId);
        if (draft) draft.attachment = null;
      }
      if (this.editingCardId) {
        const card = this.findCardById(this.editingCardId);
        if (card) {
          card.attachment = null;
          card.type = 'text';
        }
      }
      this.updateAttachmentPreviewUI();
      this.syncActiveDraftFromInputs();
      this.saveState();
    });

    // Initialize Padlet Striped Multi-Tool Toolbar & Shortcuts
    this.initAttachmentToolbar();

    // Submodal Search button & Enter key
    document.getElementById('doSearchBtn')?.addEventListener('click', () => {
      const q = this.mediaQueryInput?.value.trim();
      if (q) this.performMediaSearch(q);
    });

    this.mediaQueryInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = this.mediaQueryInput.value.trim();
        if (q) this.performMediaSearch(q);
      }
    });

    // Add Section button
    document.getElementById('addSectionBtn')?.addEventListener('click', () => {
      if (!this.requireAuth('create a section')) return;
      const nextNum = this.state.sections.length + 1;
      const newSec = {
        id: 'sec-' + Date.now(),
        title: `Section ${nextNum}`,
        cards: []
      };
      this.state.sections.push(newSec);
      this.saveState();
      this.renderBoard();
      this.showToast(`Added ${newSec.title}`);
      this.sectionsTrack.parentElement.scrollLeft = this.sectionsTrack.parentElement.scrollWidth;

      if (this.backend && this.backend.isConnected) {
        this.backend.createSection(newSec);
      }
    });

    // Search Toggle in Top Header
    document.getElementById('searchToggleBtn')?.addEventListener('click', () => {
      const isOpen = this.searchOverlay.classList.contains('is-open');
      if (isOpen) {
        this.searchOverlay.hidden = true;
        this.searchOverlay.classList.remove('is-open');
      } else {
        this.searchOverlay.hidden = false;
        this.searchOverlay.classList.add('is-open');
        this.boardSearchInput.focus();
      }
    });

    document.getElementById('closeSearchBtn')?.addEventListener('click', () => {
      this.searchOverlay.hidden = true;
      this.searchOverlay.classList.remove('is-open');
      this.boardSearchInput.value = '';
      this.filterBoard('');
    });

    this.boardSearchInput.addEventListener('input', (e) => {
      this.filterBoard(e.target.value);
    });

  }

  /* ========================================================================
     1. Slideshow Presentation Deck
     ======================================================================== */

  initHorizontalBoardScroll() {
    const container = this.boardContainer;
    if (!container) return;

    const leftBtn = document.getElementById('boardScrollLeftBtn');
    const rightBtn = document.getElementById('boardScrollRightBtn');

    let wheelRaf = null;
    let wheelTargetScrollLeft = container.scrollLeft;
    let inertiaRaf = null;

    const cancelInertia = () => {
      if (inertiaRaf !== null) {
        cancelAnimationFrame(inertiaRaf);
        inertiaRaf = null;
      }
    };

    const cancelWheelAnim = () => {
      if (wheelRaf !== null) {
        cancelAnimationFrame(wheelRaf);
        wheelRaf = null;
      }
    };

    const updateScrollArrows = () => {
      const isVisible =
        container.style.display !== 'none' &&
        container.offsetParent !== null;
      const overflows = isVisible && container.scrollWidth > container.clientWidth + 4;

      container.classList.toggle('can-pan', overflows);

      if (leftBtn) {
        leftBtn.classList.toggle('visible', overflows && container.scrollLeft > 4);
      }
      if (rightBtn) {
        const atRightEdge = container.scrollLeft + container.clientWidth >= container.scrollWidth - 4;
        rightBtn.classList.toggle('visible', overflows && !atRightEdge);
      }
    };

    leftBtn?.addEventListener('click', () => {
      cancelWheelAnim();
      cancelInertia();
      container.scrollBy({ left: -560, behavior: 'smooth' });
    });

    rightBtn?.addEventListener('click', () => {
      cancelWheelAnim();
      cancelInertia();
      container.scrollBy({ left: 560, behavior: 'smooth' });
    });

    container.addEventListener('scroll', updateScrollArrows, { passive: true });
    window.addEventListener('resize', updateScrollArrows, { passive: true });

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => updateScrollArrows());
      ro.observe(container);
      if (this.sectionsTrack) ro.observe(this.sectionsTrack);
    }

    // Also update after DOM/style visibility changes (e.g., switching from dashboard/landing to board)
    const mo = new MutationObserver(() => updateScrollArrows());
    mo.observe(container, { attributes: true, attributeFilter: ['style', 'class'] });
    if (this.sectionsTrack) {
      mo.observe(this.sectionsTrack, { childList: true });
    }

    // 2. Smart Mouse Wheel Horizontal Scroll
    container.addEventListener('wheel', (e) => {
      const activeFmt = document.body.dataset.layoutFormat || 'columns';
      if (['wall', 'grid', 'stream', 'rows', 'table', 'free', 'map'].includes(activeFmt)) return;
      if (container.scrollWidth <= container.clientWidth + 2) return;

      // Native trackpad horizontal swipe: let browser handle natively
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.deltaY === 0) return;

      cancelInertia();

      if (!e.shiftKey) {
        // Walk up from target to container: keep vertical wheel locked to any overflowing column/element
        let node = e.target instanceof Element ? e.target : null;
        while (node && node !== container) {
          if (node.scrollHeight > node.clientHeight + 2) {
            const overflowY = window.getComputedStyle(node).overflowY;
            if (overflowY === 'auto' || overflowY === 'scroll') {
              return;
            }
          }
          node = node.parentElement;
        }
      }

      e.preventDefault();
      const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
      const deltaMultiplier = e.deltaMode === 1 ? 36 : (e.deltaMode === 2 ? container.clientWidth * 0.8 : 1);
      const base = wheelRaf !== null ? wheelTargetScrollLeft : container.scrollLeft;
      wheelTargetScrollLeft = Math.max(0, Math.min(maxScroll, base + e.deltaY * deltaMultiplier));

      if (wheelRaf === null) {
        const stepWheel = () => {
          const diff = wheelTargetScrollLeft - container.scrollLeft;
          if (Math.abs(diff) <= 0.5) {
            container.scrollLeft = wheelTargetScrollLeft;
            wheelRaf = null;
            return;
          }
          container.scrollLeft += diff * 0.28;
          wheelRaf = requestAnimationFrame(stepWheel);
        };
        wheelRaf = requestAnimationFrame(stepWheel);
      }
    }, { passive: false });

    // 3. Click-and-Drag Panning with Subtle Inertia
    let isPointerDown = false;
    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;

    const interactiveIgnoreSelector =
      'button, a, input, textarea, select, [contenteditable="true"], .post-card, .add-post-btn, .add-section-btn, .section-menu-btn, .card-context-menu, .section-context-menu, .freeform-node, .freeform-toolbar, .board-map-shell';

    container.addEventListener('mousedown', (e) => {
      const activeFmt = document.body.dataset.layoutFormat || 'columns';
      if (activeFmt === 'free' || activeFmt === 'map') return;
      if (e.button !== 0) return;
      if (container.scrollWidth <= container.clientWidth + 2) return;
      if (e.target instanceof Element && e.target.closest(interactiveIgnoreSelector)) return;

      cancelWheelAnim();
      cancelInertia();

      isPointerDown = true;
      isDragging = false;
      startX = e.clientX;
      lastX = e.clientX;
      startScrollLeft = container.scrollLeft;
      lastTime = performance.now();
      velocity = 0;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isPointerDown) return;

      const dx = e.clientX - startX;
      if (!isDragging && Math.abs(dx) > 4) {
        isDragging = true;
        container.classList.add('is-panning');
      }

      if (isDragging) {
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        velocity = (e.clientX - lastX) / dt;
        lastX = e.clientX;
        lastTime = now;
        container.scrollLeft = startScrollLeft - dx;
      }
    });

    const endPan = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      container.classList.remove('is-panning');

      if (isDragging && Math.abs(velocity) > 0.5) {
        let currentVelocity = velocity;
        const stepInertia = () => {
          currentVelocity *= 0.92;
          if (Math.abs(currentVelocity) < 0.05) {
            inertiaRaf = null;
            return;
          }
          const prev = container.scrollLeft;
          const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
          const next = Math.max(0, Math.min(maxScroll, prev - currentVelocity * 16));
          container.scrollLeft = next;
          if (next === 0 || next === maxScroll || next === prev) {
            inertiaRaf = null;
            return;
          }
          inertiaRaf = requestAnimationFrame(stepInertia);
        };
        inertiaRaf = requestAnimationFrame(stepInertia);
      }

      isDragging = false;
    };

    window.addEventListener('mouseup', endPan);
    window.addEventListener('blur', endPan);

    // 4. Keyboard Left/Right Arrows
    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (container.style.display === 'none' || container.offsetParent === null) return;
      if (container.scrollWidth <= container.clientWidth + 2) return;

      const active = document.activeElement;
      if (active && (
        active.tagName === 'INPUT' ||
        active.tagName === 'TEXTAREA' ||
        active.tagName === 'SELECT' ||
        active.isContentEditable
      )) {
        return;
      }

      if (this.slideshowModal && !this.slideshowModal.hidden) return;
      if (document.querySelector('.modal-overlay.active, .settings-drawer.open, .slideshow-overlay.active')) return;

      e.preventDefault();
      cancelWheelAnim();
      cancelInertia();
      container.scrollBy({ left: e.key === 'ArrowRight' ? 288 : -288, behavior: 'smooth' });
    });

    updateScrollArrows();
  }

  initSlideshow() {
    this.slideshowModal = document.getElementById('slideshowModal');
    this.slideshowSlideViewport = document.getElementById('slideshowSlideViewport');
    this.slideshowCounter = document.getElementById('slideshowCounter');
    this.slideshowPrevBtn = document.getElementById('slideshowPrevBtn');
    this.slideshowNextBtn = document.getElementById('slideshowNextBtn');
    this.slideshowPlayBtn = document.getElementById('slideshowPlayBtn');
    this.slideshowPlayIcon = document.getElementById('slideshowPlayIcon');
    this.slideshowTimelineTrack = document.getElementById('slideshowTimelineTrack');
    this.slideshowState = { activeIndex: 0, slides: [], isPlaying: false, timer: null };

    document.getElementById('slideshowBtn')?.addEventListener('click', () => this.openSlideshow());
    document.getElementById('exitSlideshowBtn')?.addEventListener('click', () => this.exitSlideshow());
    this.slideshowPrevBtn?.addEventListener('click', () => this.prevSlide());
    this.slideshowNextBtn?.addEventListener('click', () => this.nextSlide());
    this.slideshowPlayBtn?.addEventListener('click', () => this.togglePlaySlideshow());
    document.getElementById('slideshowShareBtn')?.addEventListener('click', () => {
      this.exitSlideshow();
      this.openShareDrawer();
    });
    document.getElementById('slideshowFullscreenBtn')?.addEventListener('click', () => this.toggleFullscreen());

    // Keyboard navigation in slideshow
    window.addEventListener('keydown', (e) => {
      if (this.slideshowModal && !this.slideshowModal.hidden) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
          e.preventDefault();
          this.nextSlide();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.prevSlide();
        } else if (e.key === 'Escape') {
          this.exitSlideshow();
        }
      }
    });
  }

  openSlideshow(startCardId = null) {
    const slides = [
      {
        type: 'title',
        title: this.state.boardTitle || this.state.board?.title || 'Untitled Board',
        author: this.state.boardAuthor || 'Anonymous'
      }
    ];

    this.state.sections.forEach(sec => {
      sec.cards.forEach(card => {
        slides.push({
          type: 'card',
          section: sec,
          card: card
        });
      });
    });

    this.slideshowState.slides = slides;
    this.slideshowState.activeIndex = 0;

    if (startCardId) {
      const idx = slides.findIndex(s => s.card && s.card.id === startCardId);
      if (idx !== -1) this.slideshowState.activeIndex = idx;
    }

    if (this.slideshowModal) this.slideshowModal.hidden = false;
    this.renderSlideshowSlide();
  }

  exitSlideshow() {
    if (this.slideshowState.timer) {
      clearInterval(this.slideshowState.timer);
      this.slideshowState.timer = null;
    }
    this.slideshowState.isPlaying = false;
    if (this.slideshowPlayIcon) {
      this.slideshowPlayIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
    }
    if (this.slideshowModal) this.slideshowModal.hidden = true;
  }

  renderSlideshowSlide() {
    const { activeIndex, slides } = this.slideshowState;
    if (!slides.length || !this.slideshowSlideViewport) return;

    const current = slides[activeIndex];
    if (this.slideshowCounter) this.slideshowCounter.textContent = `${activeIndex + 1} / ${slides.length}`;
    if (this.slideshowPrevBtn) this.slideshowPrevBtn.disabled = activeIndex === 0;
    if (this.slideshowNextBtn) this.slideshowNextBtn.disabled = activeIndex === slides.length - 1;

    // Render timeline notches
    if (this.slideshowTimelineTrack) {
      this.slideshowTimelineTrack.innerHTML = '';
      slides.forEach((_, idx) => {
        const notch = document.createElement('div');
        notch.className = `slideshow-timeline-notch ${idx === activeIndex ? 'is-active' : ''}`;
        notch.title = `Slide ${idx + 1}`;
        notch.addEventListener('click', () => {
          this.slideshowState.activeIndex = idx;
          this.renderSlideshowSlide();
        });
        this.slideshowTimelineTrack.appendChild(notch);
      });
    }

    if (current.type === 'title') {
      this.slideshowSlideViewport.innerHTML = `
        <div class="slideshow-title-slide">
          <div class="slideshow-qr-corner">
            ${this.generateQrSvg(window.location.href)}
          </div>
          <div class="slideshow-title-author">${this.escapeHtml(current.author)}</div>
          <div class="slideshow-title-heading">${this.escapeHtml(current.title)}</div>
        </div>
      `;
    } else {
      const { section, card } = current;
      let mediaHtml = '';
      if (card.attachment) {
        if (card.attachment.type === 'youtube' || card.attachment.videoUrl) {
          mediaHtml = `
            <div class="slideshow-slide-media">
              <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" allowfullscreen></iframe>
            </div>
          `;
        } else if (card.attachment.imageUrl || card.attachment.thumbnailUrl) {
          mediaHtml = `
            <div class="slideshow-slide-media">
              <img src="${this.escapeHtml(card.attachment.imageUrl || card.attachment.thumbnailUrl)}" alt="${this.escapeHtml(card.title || 'Slide image')}" />
            </div>
          `;
        }
      }

      let bodyText = '';
      if (card.body) {
        bodyText = card.body;
      } else if (card.content) {
        if (card.content.intro) bodyText += card.content.intro + '\n\n';
        if (card.content.body) bodyText += card.content.body;
      } else if (card.attachment && card.attachment.caption) {
        bodyText = card.attachment.caption;
      }

      this.slideshowSlideViewport.innerHTML = `
        <div class="slideshow-card-slide">
          <div class="slideshow-slide-section-pill">${this.escapeHtml(section.title)}</div>
          <div class="slideshow-slide-title">${this.escapeHtml(card.title || 'Untitled note')}</div>
          ${mediaHtml}
          ${bodyText ? `<div class="slideshow-slide-body card-text-content">${this.renderRichText(bodyText)}</div>` : ''}
          <div class="slideshow-slide-footer">
            <span>Posted by contributor</span>
            <span>${card.reactions || 0} reflections</span>
          </div>
        </div>
      `;
    }
  }

  nextSlide() {
    if (this.slideshowState.activeIndex < this.slideshowState.slides.length - 1) {
      this.slideshowState.activeIndex++;
      this.renderSlideshowSlide();
    } else if (this.slideshowState.isPlaying) {
      this.slideshowState.activeIndex = 0;
      this.renderSlideshowSlide();
    }
  }

  prevSlide() {
    if (this.slideshowState.activeIndex > 0) {
      this.slideshowState.activeIndex--;
      this.renderSlideshowSlide();
    }
  }

  togglePlaySlideshow() {
    this.slideshowState.isPlaying = !this.slideshowState.isPlaying;
    if (this.slideshowState.isPlaying) {
      if (this.slideshowPlayIcon) {
        this.slideshowPlayIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
      }
      this.showToast('Auto-play started (4s)');
      this.slideshowState.timer = setInterval(() => this.nextSlide(), 4000);
    } else {
      if (this.slideshowPlayIcon) {
        this.slideshowPlayIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
      }
      clearInterval(this.slideshowState.timer);
      this.slideshowState.timer = null;
      this.showToast('Auto-play paused');
    }
  }

  /* ========================================================================
     2. Share Drawer & QR Modal
     ======================================================================== */

  initShareDrawer() {
    this.shareDrawer = document.getElementById('shareDrawer');
    this.qrModal = document.getElementById('qrModal');

    document.getElementById('shareBtn')?.addEventListener('click', () => this.openShareDrawer());
    document.getElementById('closeShareDrawerBtn')?.addEventListener('click', () => this.closeShareDrawer());
    this.shareDrawer?.addEventListener('click', (e) => {
      if (e.target === this.shareDrawer) this.closeShareDrawer();
    });

    // Quick Tiles
    document.getElementById('quickCopyLinkBtn')?.addEventListener('click', () => this.copyBoardLink());
    document.getElementById('shareCopyLinkItem')?.addEventListener('click', () => this.copyBoardLink());

    document.getElementById('quickQrCodeBtn')?.addEventListener('click', () => this.openQrModal());
    document.getElementById('shareQrCodeItem')?.addEventListener('click', () => this.openQrModal());
    document.getElementById('closeQrModalBtn')?.addEventListener('click', () => this.closeQrModal());
    this.qrModal?.addEventListener('click', (e) => {
      if (e.target === this.qrModal) this.closeQrModal();
    });

    document.getElementById('quickEmbedBtn')?.addEventListener('click', () => this.copyEmbedSnippet());
    document.getElementById('shareEmbedItem')?.addEventListener('click', () => this.copyEmbedSnippet());

    document.getElementById('quickExportPdfBtn')?.addEventListener('click', () => window.print());
    document.getElementById('exportPdfItem')?.addEventListener('click', () => window.print());
    document.getElementById('exportImageItem')?.addEventListener('click', () => window.print());
    document.getElementById('printBoardItem')?.addEventListener('click', () => window.print());

    document.getElementById('exportCsvItem')?.addEventListener('click', () => this.exportCsv());
  }

  openShareDrawer() {
    this.closeAllDrawers();
    if (this.shareDrawer) this.shareDrawer.hidden = false;
  }

  closeShareDrawer() {
    if (this.shareDrawer) this.shareDrawer.hidden = true;
  }

  openQrModal() {
    if (!this.qrModal) return;
    const container = document.getElementById('qrCanvasContainer');
    if (container) {
      container.innerHTML = this.generateQrSvg(window.location.href);
    }
    this.qrModal.hidden = false;
  }

  closeQrModal() {
    if (this.qrModal) this.qrModal.hidden = true;
  }

  copyBoardLink() {
    navigator.clipboard?.writeText(window.location.href);
    this.showToast('Board link copied to clipboard!');
  }

  copyEmbedSnippet() {
    const snippet = `<iframe src="${window.location.href}" width="100%" height="600" style="border:0;border-radius:16px;" allowfullscreen></iframe>`;
    navigator.clipboard?.writeText(snippet);
    this.showToast('Embed code copied to clipboard!');
  }

  exportCsv() {
    let csv = 'Section,Title,Type,Color,Content,Reactions\n';
    this.state.sections.forEach(sec => {
      sec.cards.forEach(c => {
        let body = '';
        if (c.content && c.content.body) body = c.content.body;
        else if (c.attachment && c.attachment.caption) body = c.attachment.caption;
        const line = [
          `"${(sec.title || '').replace(/"/g, '""')}"`,
          `"${(c.title || '').replace(/"/g, '""')}"`,
          `"${c.type || 'text'}"`,
          `"${c.color || 'white'}"`,
          `"${body.replace(/"/g, '""')}"`,
          `"${c.reactions || 0}"`
        ].join(',');
        csv += line + '\n';
      });
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'padles-physics-reflections.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.showToast('Exported padles-physics-reflections.csv');
  }

  /* ========================================================================
     3. Padlet Authentic Settings Panel (surfaceSettingsMainPanel)
     ======================================================================== */

  initSettingsDrawer() {
    this.settingsPanel = document.getElementById('surfaceSettingsMainPanel');
    this.settingsDrawer = this.settingsPanel;

    // Open button triggers (both topbar button and any legacy trigger)
    document.getElementById('surfaceSettingsButton')?.addEventListener('click', () => this.openSettingsDrawer());
    document.getElementById('settingsBtn')?.addEventListener('click', () => this.openSettingsDrawer());

    // Close button triggers
    document.getElementById('settingsMainPanelCloseButton')?.addEventListener('click', () => this.closeSettingsDrawer());
    document.getElementById('settingsWallpaperCloseBtn')?.addEventListener('click', () => this.closeSettingsDrawer());
    document.getElementById('settingsIconCloseBtn')?.addEventListener('click', () => this.closeSettingsDrawer());
    document.getElementById('settingsFormatCloseBtn')?.addEventListener('click', () => this.closeSettingsDrawer());
    document.getElementById('settingsSortCloseBtn')?.addEventListener('click', () => this.closeSettingsDrawer());
    document.getElementById('settingsReactionsCloseBtn')?.addEventListener('click', () => this.closeSettingsDrawer());
    document.getElementById('settingsCommentsCloseBtn')?.addEventListener('click', () => this.closeSettingsDrawer());
    document.getElementById('settingsPostFieldsCloseBtn')?.addEventListener('click', () => this.closeSettingsDrawer());

    // Backdrop click closes settings
    this.settingsPanel?.addEventListener('click', (e) => {
      if (e.target === this.settingsPanel) this.closeSettingsDrawer();
    });

    // Escape key closes settings
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.settingsPanel && !this.settingsPanel.hidden) {
        this.closeSettingsDrawer();
      }
    });

    // Subview Back Buttons
    document.getElementById('settingsWallpaperBackBtn')?.addEventListener('click', () => this.backToMainSettings());
    document.getElementById('settingsIconBackBtn')?.addEventListener('click', () => this.backToMainSettings());
    document.getElementById('settingsFormatBackBtn')?.addEventListener('click', () => this.backToMainSettings());
    document.getElementById('settingsSortBackBtn')?.addEventListener('click', () => this.backToMainSettings());
    document.getElementById('settingsReactionsBackBtn')?.addEventListener('click', () => this.backToMainSettings());
    document.getElementById('settingsCommentsBackBtn')?.addEventListener('click', () => this.backToMainSettings());
    document.getElementById('settingsPostFieldsBackBtn')?.addEventListener('click', () => this.backToMainSettings());

    // Navigation Tabs with smooth anchor scroll & sliding indicator
    const tabItems = document.querySelectorAll('.settings-tab-item');
    tabItems.forEach(tab => {
      tab.addEventListener('click', () => {
        tabItems.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.updateTabIndicator(tab);

        const targetId = tab.dataset.target;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Auto-grow helper for textareas
    const autoGrow = (el) => {
      if (!el) return;
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    };

    // 1. Heading Section Inputs
    const titleInput = document.getElementById('wall-title-input');
    titleInput?.addEventListener('input', (e) => {
      autoGrow(e.target);
      const val = e.target.value;
      this.state.title = val;
      if (!this.state.settings) this.state.settings = {};
      this.state.settings.title = val;
      const titleEl = document.getElementById('boardTitle');
      if (titleEl) titleEl.textContent = val || 'Untitled Padles';
      document.title = `${val || 'Untitled Padles'} — Padles`;
      this.saveState();
      this.syncSettingsToCloud();
    });

    const descInput = document.getElementById('wall-desc-input');
    descInput?.addEventListener('input', (e) => {
      autoGrow(e.target);
      const val = e.target.value;
      this.state.description = val;
      if (!this.state.settings) this.state.settings = {};
      this.state.settings.description = val;
      const descEl = document.getElementById('boardDescription');
      if (descEl) {
        descEl.textContent = val;
        descEl.style.display = val ? 'block' : 'none';
      }
      this.saveState();
      this.syncSettingsToCloud();
    });

    // Icon row opens Icon Picker subpanel
    document.getElementById('settingRowIcon')?.addEventListener('click', () => {
      this.showSettingsSubview('settingsIconSubview');
    });

    // 2. Appearance Section
    document.getElementById('settingRowWallpaper')?.addEventListener('click', () => {
      this.showSettingsSubview('settingsWallpaperSubview');
    });

    document.getElementById('colorSchemeDarkBtn')?.addEventListener('click', () => {
      this.applyColorScheme('dark');
      this.saveState();
      this.syncSettingsToCloud();
    });

    document.getElementById('colorSchemeLightBtn')?.addEventListener('click', () => {
      this.applyColorScheme('light');
      this.saveState();
      this.syncSettingsToCloud();
    });

    document.getElementById('fontBtnNiagara')?.addEventListener('click', () => { this.applyFont('niagara'); this.saveState(); this.syncSettingsToCloud(); });
    document.getElementById('fontBtnThames')?.addEventListener('click', () => { this.applyFont('thames'); this.saveState(); this.syncSettingsToCloud(); });
    document.getElementById('fontBtnFuji')?.addEventListener('click', () => { this.applyFont('fuji'); this.saveState(); this.syncSettingsToCloud(); });
    document.getElementById('fontBtnAlps')?.addEventListener('click', () => { this.applyFont('alps'); this.saveState(); this.syncSettingsToCloud(); });

    document.getElementById('postSizeStandardBtn')?.addEventListener('click', () => { this.applyPostSize('standard'); this.saveState(); this.syncSettingsToCloud(); });
    document.getElementById('postSizeWideBtn')?.addEventListener('click', () => { this.applyPostSize('wide'); this.saveState(); this.syncSettingsToCloud(); });

    document.getElementById('sectionBarStyleTabBtn')?.addEventListener('click', () => { this.applySectionBarStyle('tab'); this.saveState(); this.syncSettingsToCloud(); });
    document.getElementById('sectionBarStylePillBtn')?.addEventListener('click', () => { this.applySectionBarStyle('pill'); this.saveState(); this.syncSettingsToCloud(); });
    document.getElementById('sectionBarStyleUnderlineBtn')?.addEventListener('click', () => { this.applySectionBarStyle('underline'); this.saveState(); this.syncSettingsToCloud(); });

    document.getElementById('sectionCountOnBtn')?.addEventListener('click', () => { this.applySectionPostCount(true); this.saveState(); this.syncSettingsToCloud(); });
    document.getElementById('sectionCountOffBtn')?.addEventListener('click', () => { this.applySectionPostCount(false); this.saveState(); this.syncSettingsToCloud(); });

    // 3. Layout Section
    document.getElementById('newPostFirstBtn')?.addEventListener('click', () => { this.applyNewPostPosition('first'); this.saveState(); this.syncSettingsToCloud(); });
    document.getElementById('newPostLastBtn')?.addEventListener('click', () => { this.applyNewPostPosition('last'); this.saveState(); this.syncSettingsToCloud(); });

    // 4. Posts Section (Post fields subview)
    document.getElementById('settingRowPostFields')?.addEventListener('click', () => {
      this.showSettingsSubview('settingsPostFieldsSubview');
    });

    document.getElementById('addCustomFieldBtn')?.addEventListener('click', () => {
      this.showToast('Custom field creator coming soon!');
    });

    document.getElementById('settingAuthorTimeToggle')?.addEventListener('click', () => {
      const current = !(this.state.settings?.showAuthorAndTime === false);
      this.applyAttribution(!current);
      this.saveState();
      this.syncSettingsToCloud();
    });

    // 5. Engagement Section
    document.getElementById('settingRowComments')?.addEventListener('click', () => {
      this.showSettingsSubview('settingsCommentsSubview');
    });

    // 7. Advanced Section
    document.getElementById('surfaceUrlCopyButton')?.addEventListener('click', () => {
      const copyBtn = document.getElementById('surfaceUrlCopyButton');
      const url = window.location.href;
      const onSuccess = () => {
        this.showToast('Board URL copied to clipboard!');
        if (copyBtn) {
          const originalText = copyBtn.textContent;
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = originalText; }, 2000);
        }
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(onSuccess).catch(() => {
          const inp = document.getElementById('surfaceSettingsChangeUrlInput');
          if (inp) { inp.select(); document.execCommand('copy'); onSuccess(); }
        });
      } else {
        const inp = document.getElementById('surfaceSettingsChangeUrlInput');
        if (inp) {
          inp.select();
          document.execCommand('copy');
          onSuccess();
        }
      }
    });

    // Initialize authentic floating popovers (Format, Sort, Reactions, Moderation, Protection)
    this.initSettingsPopovers();

    // Initialize subpanels
    this.initWallpaperSubview();
    this.initIconSubview();
    this.initFormatSubview();
    this.initSortSubview();
    this.initReactionsSubview();
    this.initCommentsSubview();
  }

  openSettingsDrawer() {
    if (!this.requireAuth('edit board settings')) return;
    if (!this.isBoardOwner()) {
      this.showToast('Only the board owner can edit board settings.');
      return;
    }
    this.closeAllDrawers();
    this.backToMainSettings();

    // Populate current values in inputs
    const s = this.state.settings || {};
    const titleInput = document.getElementById('wall-title-input');
    if (titleInput) {
      titleInput.value = s.title || this.state.title || 'Untitled Board';
      titleInput.style.height = 'auto';
      titleInput.style.height = `${titleInput.scrollHeight}px`;
    }

    const descInput = document.getElementById('wall-desc-input');
    if (descInput) {
      descInput.value = s.description !== undefined ? s.description : (this.state.description || '');
      descInput.style.height = 'auto';
      descInput.style.height = `${descInput.scrollHeight}px`;
    }

    const iconPanelTitle = document.getElementById('icon-panel-title');
    if (iconPanelTitle) {
      iconPanelTitle.textContent = s.icon || this.state.icon || 'No icon';
    }

    const iconDisplay = document.getElementById('settingCurrentIconDisplay');
    if (iconDisplay) {
      iconDisplay.textContent = s.icon || this.state.icon || 'None';
    }

    const urlInput = document.getElementById('surfaceSettingsChangeUrlInput');
    if (urlInput) urlInput.value = window.location.href;

    const urlCaption = document.getElementById('currentUrlCaption');
    if (urlCaption) urlCaption.textContent = window.location.href;

    if (this.settingsPanel) this.settingsPanel.hidden = false;

    // Update tab indicator on first visible tab
    requestAnimationFrame(() => {
      const activeTab = document.querySelector('.settings-tab-item.active') || document.querySelector('.settings-tab-item');
      if (activeTab) this.updateTabIndicator(activeTab);
    });
  }

  closeSettingsDrawer() {
    this.closeSettingsPopovers();
    if (this.settingsPanel) this.settingsPanel.hidden = true;
  }

  /* ==========================================================================
     Padles Authentic Settings Floating Popovers Engine
     ========================================================================== */

  initSettingsPopovers() {
    this.settingsPopoverOverlay = document.getElementById('settingsPopoverOverlay');
    this.popovers = {
      format: document.getElementById('settingsFormatPopover'),
      sort: document.getElementById('settingsSortPopover'),
      reactions: document.getElementById('settingsReactionsPopover'),
      moderation: document.getElementById('settingsModerationPopover'),
      protection: document.getElementById('settingsProtectionPopover')
    };

    // Close on overlay backdrop click
    this.settingsPopoverOverlay?.addEventListener('click', (e) => {
      if (e.target === this.settingsPopoverOverlay) {
        this.closeSettingsPopovers();
      }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.settingsPopoverOverlay && !this.settingsPopoverOverlay.hidden) {
        e.stopPropagation();
        this.closeSettingsPopovers();
      }
    });

    // Wire trigger buttons
    const triggerPairs = [
      { triggerId: 'settingFormatBtn', rowId: 'settingRowFormat', popoverKey: 'format' },
      { triggerId: 'sortPostsBtn', rowId: 'settingRowSort', popoverKey: 'sort' },
      { triggerId: 'settingEmojiPresetBtn', rowId: 'settingRowEmojiPreset', popoverKey: 'reactions' },
      { triggerId: 'settingModerationBtn', rowId: 'settingRowModeration', popoverKey: 'moderation' },
      { triggerId: 'settingCopyProtectionBtn', rowId: 'settingRowCopyProtection', popoverKey: 'protection' }
    ];

    triggerPairs.forEach(({ triggerId, rowId, popoverKey }) => {
      const triggerEl = document.getElementById(triggerId);
      const rowEl = document.getElementById(rowId);

      const toggleHandler = (e) => {
        e.stopPropagation();
        const popover = this.popovers[popoverKey];
        if (!popover) return;
        const targetAnchor = triggerEl || rowEl;
        if (!this.settingsPopoverOverlay.hidden && !popover.hidden) {
          this.closeSettingsPopovers();
        } else {
          this.openSettingsPopover(popover, targetAnchor);
        }
      };

      triggerEl?.addEventListener('click', toggleHandler);
      rowEl?.addEventListener('click', (e) => {
        if (!triggerEl?.contains(e.target)) {
          toggleHandler(e);
        }
      });
    });

    this.initFormatPopoverItems();
    this.initSortPopoverItems();
    this.initReactionsPopoverItems();
    this.initModerationPopoverItems();
    this.initProtectionPopoverItems();
  }

  openSettingsPopover(popoverEl, anchorEl) {
    this.closeSettingsPopovers();
    if (!popoverEl || !anchorEl || !this.settingsPopoverOverlay) return;

    this.settingsPopoverOverlay.hidden = false;
    popoverEl.hidden = false;

    // Anchor calculation matching Padlet: right-aligned to trigger button
    const rect = anchorEl.getBoundingClientRect();
    const popoverWidth = 256;
    let left = rect.right - popoverWidth;
    if (left < 16) left = 16;
    if (left + popoverWidth > window.innerWidth - 16) {
      left = window.innerWidth - popoverWidth - 16;
    }

    // Measure exact rendered height after unhiding
    const popoverHeight = popoverEl.offsetHeight || 395;
    const windowH = window.innerHeight;
    let top = rect.bottom + 6;

    if (top + popoverHeight > windowH - 16) {
      const topAbove = rect.top - popoverHeight - 6;
      if (topAbove >= 16) {
        top = topAbove;
      } else {
        top = Math.max(16, windowH - popoverHeight - 16);
      }
    }

    popoverEl.style.position = 'absolute';
    popoverEl.style.top = `${top}px`;
    popoverEl.style.left = `${left}px`;
  }

  closeSettingsPopovers() {
    if (this.settingsPopoverOverlay) this.settingsPopoverOverlay.hidden = true;
    if (this.popovers) {
      Object.values(this.popovers).forEach(p => {
        if (p) p.hidden = true;
      });
    }
  }

  initFormatPopoverItems() {
    const popover = this.popovers?.format;
    if (!popover) return;
    popover.querySelectorAll('.popover-item-btn[data-format]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fmt = btn.dataset.format;
        this.selectFormatFromPopover(fmt);
        this.closeSettingsPopovers();
      });
    });
  }

  selectFormatFromPopover(format, skipSave = false) {
    const formatNames = {
      wall: 'Wall',
      columns: 'Columns',
      grid: 'Grid',
      table: 'Table',
      free: 'Freeform',
      rows: 'Rows',
      timeline: 'Timeline',
      stream: 'Stream',
      map: 'Map'
    };
    const popover = this.popovers?.format;
    if (popover) {
      popover.querySelectorAll('.popover-item-btn[data-format]').forEach(btn => {
        const isActive = btn.dataset.format === format;
        btn.classList.toggle('active', isActive);
        const check = btn.querySelector('.popover-item-check');
        if (check) check.hidden = !isActive;
      });
    }

    const label = document.getElementById('currentFormatLabel');
    if (label) label.textContent = formatNames[format] || format;

    this.applyLayoutFormat(format);
    if (!skipSave) {
      this.saveState();
      this.syncSettingsToCloud();
    }
  }

  initSortPopoverItems() {
    const popover = this.popovers?.sort;
    if (!popover) return;
    popover.querySelectorAll('.popover-item-btn[data-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sortVal = btn.dataset.sort;
        this.selectSortFromPopover(sortVal);
        this.closeSettingsPopovers();
      });
    });
  }

  selectSortFromPopover(sortType, skipSave = false) {
    const labels = {
      manual: 'Drag and drop',
      date_desc: 'Date published',
      date_asc: 'Date published',
      subject_asc: 'Post subject',
      random: 'Random'
    };
    const popover = this.popovers?.sort;
    const radioActiveSvg = `<svg viewBox="0 0 32 32" height="24" width="24" fill="currentColor"><path d="M26.667 16c0-5.891-4.776-10.667-10.667-10.667S5.333 10.109 5.333 16 10.109 26.667 16 26.667 26.667 21.891 26.667 16m2.666 0c0 7.364-5.97 13.333-13.333 13.333S2.667 23.363 2.667 16 8.637 2.667 16 2.667 29.333 8.637 29.333 16M16 24.889A8.89 8.89 0 1 0 16 7.11a8.89 8.89 0 0 0 0 17.779"/></svg>`;
    const radioInactiveSvg = `<svg viewBox="0 0 32 32" height="24" width="24" fill="currentColor"><path d="M16 26.667c-5.891 0-10.667-4.776-10.667-10.667S10.109 5.333 16 5.333 26.667 10.109 26.667 16 21.891 26.667 16 26.667m0 2.666c7.364 0 13.333-5.97 13.333-13.333S23.363 2.667 16 2.667 2.667 8.637 2.667 16 8.637 29.333 16 29.333"/></svg>`;

    if (popover) {
      popover.querySelectorAll('.popover-item-btn[data-sort]').forEach(btn => {
        const isActive = btn.dataset.sort === sortType;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
        const iconSpan = btn.querySelector('.popover-radio-icon');
        if (iconSpan) {
          iconSpan.classList.toggle('active', isActive);
          iconSpan.innerHTML = isActive ? radioActiveSvg : radioInactiveSvg;
        }
      });
    }

    const sortLabel = document.getElementById('currentSortLabel');
    if (sortLabel) sortLabel.textContent = labels[sortType] || 'Drag and drop';

    this.applySort(sortType);
    if (!skipSave) {
      this.saveState();
      this.syncSettingsToCloud();
    }
  }

  initReactionsPopoverItems() {
    const popover = this.popovers?.reactions;
    if (!popover) return;
    popover.querySelectorAll('.popover-item-btn[data-reactions]').forEach(btn => {
      btn.addEventListener('click', () => {
        const reactionsVal = btn.dataset.reactions;
        this.selectReactionsFromPopover(reactionsVal);
        this.closeSettingsPopovers();
      });
    });
  }

  selectReactionsFromPopover(val, skipSave = false) {
    const labels = {
      all: 'All emojis',
      heart: 'Heart',
      thumbs_up: 'Thumbs up',
      classic: 'Classic',
      off: 'Off'
    };
    const popover = this.popovers?.reactions;
    const radioActiveSvg = `<svg viewBox="0 0 32 32" height="24" width="24" fill="currentColor"><path d="M26.667 16c0-5.891-4.776-10.667-10.667-10.667S5.333 10.109 5.333 16 10.109 26.667 16 26.667 26.667 21.891 26.667 16m2.666 0c0 7.364-5.97 13.333-13.333 13.333S2.667 23.363 2.667 16 8.637 2.667 16 2.667 29.333 8.637 29.333 16M16 24.889A8.89 8.89 0 1 0 16 7.11a8.89 8.89 0 0 0 0 17.779"/></svg>`;
    const radioInactiveSvg = `<svg viewBox="0 0 32 32" height="24" width="24" fill="currentColor"><path d="M16 26.667c-5.891 0-10.667-4.776-10.667-10.667S10.109 5.333 16 5.333 26.667 10.109 26.667 16 21.891 26.667 16 26.667m0 2.666c7.364 0 13.333-5.97 13.333-13.333S23.363 2.667 16 2.667 2.667 8.637 2.667 16 8.637 29.333 16 29.333"/></svg>`;

    if (popover) {
      popover.querySelectorAll('.popover-item-btn[data-reactions]').forEach(btn => {
        const isActive = btn.dataset.reactions === val;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
        const iconSpan = btn.querySelector('.popover-radio-icon');
        if (iconSpan) {
          iconSpan.classList.toggle('active', isActive);
          iconSpan.innerHTML = isActive ? radioActiveSvg : radioInactiveSvg;
        }
      });
    }

    const btnLabel = document.getElementById('currentEmojiPresetLabel');
    if (btnLabel) btnLabel.textContent = labels[val] || 'All emojis';

    this.applyReactionsPreset(val);
    if (!skipSave) {
      this.saveState();
      this.syncSettingsToCloud();
    }
  }

  initModerationPopoverItems() {
    const popover = this.popovers?.moderation;
    if (!popover) return;
    popover.querySelectorAll('.popover-item-btn[data-moderation]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modVal = btn.dataset.moderation;
        this.selectModerationFromPopover(modVal);
        this.closeSettingsPopovers();
      });
    });
  }

  selectModerationFromPopover(val, skipSave = false) {
    const labels = {
      none: 'None',
      auto: 'Auto',
      manual: 'Manual'
    };
    const popover = this.popovers?.moderation;
    const radioActiveSvg = `<svg viewBox="0 0 32 32" height="24" width="24" fill="currentColor"><path d="M26.667 16c0-5.891-4.776-10.667-10.667-10.667S5.333 10.109 5.333 16 10.109 26.667 16 26.667 26.667 21.891 26.667 16m2.666 0c0 7.364-5.97 13.333-13.333 13.333S2.667 23.363 2.667 16 8.637 2.667 16 2.667 29.333 8.637 29.333 16M16 24.889A8.89 8.89 0 1 0 16 7.11a8.89 8.89 0 0 0 0 17.779"/></svg>`;
    const radioInactiveSvg = `<svg viewBox="0 0 32 32" height="24" width="24" fill="currentColor"><path d="M16 26.667c-5.891 0-10.667-4.776-10.667-10.667S10.109 5.333 16 5.333 26.667 10.109 26.667 16 21.891 26.667 16 26.667m0 2.666c7.364 0 13.333-5.97 13.333-13.333S23.363 2.667 16 2.667 2.667 8.637 2.667 16 8.637 29.333 16 29.333"/></svg>`;

    if (popover) {
      popover.querySelectorAll('.popover-item-btn[data-moderation]').forEach(btn => {
        const isActive = btn.dataset.moderation === val;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
        const iconSpan = btn.querySelector('.popover-radio-icon');
        if (iconSpan) {
          iconSpan.classList.toggle('active', isActive);
          iconSpan.innerHTML = isActive ? radioActiveSvg : radioInactiveSvg;
        }
      });
    }

    const label = document.getElementById('currentModerationLabel');
    if (label) label.textContent = labels[val] || val;

    if (!this.state.settings) this.state.settings = {};
    this.state.settings.moderation = val;
    if (!skipSave) {
      this.saveState();
      this.syncSettingsToCloud();
    }
  }

  initProtectionPopoverItems() {
    const popover = this.popovers?.protection;
    if (!popover) return;
    popover.querySelectorAll('.popover-item-btn[data-protection]').forEach(btn => {
      btn.addEventListener('click', () => {
        const protVal = btn.dataset.protection;
        this.selectProtectionFromPopover(protVal);
        this.closeSettingsPopovers();
      });
    });
  }

  selectProtectionFromPopover(val, skipSave = false) {
    const labels = {
      none: 'None',
      no_remakes: 'Disable remakes',
      disable_remakes: 'Disable remakes',
      disable_all: 'Disable all'
    };
    const popover = this.popovers?.protection;
    const radioActiveSvg = `<svg viewBox="0 0 32 32" height="24" width="24" fill="currentColor"><path d="M26.667 16c0-5.891-4.776-10.667-10.667-10.667S5.333 10.109 5.333 16 10.109 26.667 16 26.667 26.667 21.891 26.667 16m2.666 0c0 7.364-5.97 13.333-13.333 13.333S2.667 23.363 2.667 16 8.637 2.667 16 2.667 29.333 8.637 29.333 16M16 24.889A8.89 8.89 0 1 0 16 7.11a8.89 8.89 0 0 0 0 17.779"/></svg>`;
    const radioInactiveSvg = `<svg viewBox="0 0 32 32" height="24" width="24" fill="currentColor"><path d="M16 26.667c-5.891 0-10.667-4.776-10.667-10.667S10.109 5.333 16 5.333 26.667 10.109 26.667 16 21.891 26.667 16 26.667m0 2.666c7.364 0 13.333-5.97 13.333-13.333S23.363 2.667 16 2.667 2.667 8.637 2.667 16 8.637 29.333 16 29.333"/></svg>`;

    if (popover) {
      popover.querySelectorAll('.popover-item-btn[data-protection]').forEach(btn => {
        const isActive = btn.dataset.protection === val;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
        const iconSpan = btn.querySelector('.popover-radio-icon');
        if (iconSpan) {
          iconSpan.classList.toggle('active', isActive);
          iconSpan.innerHTML = isActive ? radioActiveSvg : radioInactiveSvg;
        }
      });
    }

    const label = document.getElementById('currentCopyProtectionLabel');
    if (label) label.textContent = labels[val] || val;

    if (!this.state.settings) this.state.settings = {};
    this.state.settings.copyProtection = val;
    if (!skipSave) {
      this.saveState();
      this.syncSettingsToCloud();
    }
  }

  showSettingsSubview(subviewId) {
    document.querySelectorAll('.padlet-settings-container .settings-subview').forEach(v => {
      v.classList.remove('active');
    });
    const target = document.getElementById(subviewId);
    if (target) target.classList.add('active');
  }

  backToMainSettings() {
    this.showSettingsSubview('settingsMainView');
    requestAnimationFrame(() => {
      const activeTab = document.querySelector('.settings-tab-item.active');
      if (activeTab) this.updateTabIndicator(activeTab);
    });
  }

  updateTabIndicator(tabEl) {
    const indicator = document.getElementById('settingsTabIndicator');
    if (indicator && tabEl) {
      indicator.style.left = `${tabEl.offsetLeft}px`;
      indicator.style.width = `${tabEl.offsetWidth}px`;
    }
  }

  applyLoadedSettings() {
    const s = this.state.settings || {};

    // 1. Title
    const title = s.title || this.state.title || 'Untitled Board';
    const titleEl = document.getElementById('boardTitle');
    if (titleEl) titleEl.textContent = title;
    if (this.boardContainer && this.boardContainer.style.display !== 'none') {
      document.title = `${title} — Padles`;
    }
    const titleInput = document.getElementById('wall-title-input');
    if (titleInput) titleInput.value = title;

    // 2. Description
    const desc = s.description !== undefined ? s.description : (this.state.description || '');
    const descEl = document.getElementById('boardDescription');
    if (descEl) {
      descEl.textContent = desc;
      descEl.style.display = desc ? 'block' : 'none';
    }
    const descInput = document.getElementById('wall-desc-input');
    if (descInput) descInput.value = desc;

    // 3. Icon
    const icon = s.icon || '';
    this.applyBoardIcon(icon);

    // 4. Wallpaper
    this.applyWallpaper(s.wallpaper || this.state.board?.wallpaper || 'aurora');

    // 5. Color Scheme
    this.applyColorScheme(s.colorScheme || 'dark');

    // 6. Font
    this.applyFont(s.font || 'niagara');

    // 7. Post Size
    this.applyPostSize(s.postSize || 'standard');

    // 7b. Section Bar Style & Post Count
    this.applySectionBarStyle(s.sectionBarStyle || 'tab');
    this.applySectionPostCount(s.showSectionPostCount !== false);

    // 8. Layout Format (sync popover & apply)
    this.selectFormatFromPopover(s.layoutFormat || 'columns', true);

    // 9. Attribution
    this.applyAttribution(s.showAuthorAndTime !== false);

    // 10. Comments
    this.applyComments(s.commentsEnabled !== false);

    // 11. Reactions Preset (sync popover & apply)
    this.selectReactionsFromPopover(s.reactionsPreset || 'all', true);

    // 12. Sort & New Post Position (sync popover & apply)
    this.selectSortFromPopover(s.sortBy || 'manual', true);
    this.applyNewPostPosition(s.newPostPosition || 'last');

    // 13. Moderation & Copy Protection (sync popover & apply)
    this.selectModerationFromPopover(s.moderation || 'auto', true);
    this.selectProtectionFromPopover(s.copyProtection || 'none', true);
  }

  applyWallpaper(wpId) {
    const classesToRemove = Array.from(document.body.classList).filter(
      c => c.startsWith('wallpaper-') || c.startsWith('theme-') || c === 'aurora-theme'
    );
    classesToRemove.forEach(c => document.body.classList.remove(c));

    const isCustomUrl =
      typeof wpId === 'string' &&
      (wpId.startsWith('http://') || wpId.startsWith('https://') || wpId.startsWith('data:image'));

    const mode = this.state.settings?.wallpaperMode || 'fill';

    if (isCustomUrl) {
      document.body.style.backgroundImage = `url("${wpId}")`;
      if (mode === 'tile') {
        document.body.style.backgroundSize = 'auto';
        document.body.style.backgroundRepeat = 'repeat';
        document.body.style.backgroundPosition = 'top left';
        document.body.style.backgroundAttachment = 'scroll';
        document.body.classList.add('aurora-theme', 'wallpaper-mode-tile');
      } else if (mode === 'blur') {
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundRepeat = 'no-repeat';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundAttachment = 'fixed';
        document.body.classList.add('aurora-theme', 'wallpaper-mode-blur');
      } else {
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundRepeat = 'no-repeat';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundAttachment = 'fixed';
        document.body.classList.add('aurora-theme', 'wallpaper-mode-fill');
      }
    } else {
      document.body.style.backgroundImage = '';
      document.body.style.backgroundSize = '';
      document.body.style.backgroundRepeat = '';
      document.body.style.backgroundPosition = '';
      document.body.style.backgroundAttachment = '';
      if (wpId === 'aurora') {
        document.body.classList.add('aurora-theme');
      } else {
        document.body.classList.add(`wallpaper-${wpId}`);
      }
    }

    const thumb = document.getElementById('settingWallpaperThumbPreview');
    if (thumb) {
      if (isCustomUrl) {
        thumb.style.backgroundImage = `url("${wpId}")`;
        thumb.style.backgroundSize = mode === 'tile' ? '32px 32px' : 'cover';
        thumb.style.backgroundRepeat = mode === 'tile' ? 'repeat' : 'no-repeat';
        thumb.style.backgroundPosition = mode === 'tile' ? 'top left' : 'center';
        thumb.className = 'wallpaper-thumb-preview';
      } else {
        thumb.className = `wallpaper-thumb-preview ${wpId === 'aurora' ? 'theme-swatch-aurora' : 'wallpaper-' + wpId}`;
        thumb.style.backgroundImage = '';
        thumb.style.backgroundSize = '';
        thumb.style.backgroundRepeat = '';
        thumb.style.backgroundPosition = '';
      }
    }

    if (!this.state.settings) this.state.settings = {};
    this.state.settings.wallpaper = wpId;
  }

  applyColorScheme(scheme) {
    document.body.classList.toggle('light-theme', scheme === 'light');
    document.body.classList.toggle('dark-theme', scheme === 'dark');
    document.body.classList.toggle('dark-mode', scheme === 'dark');

    document.getElementById('colorSchemeDarkBtn')?.classList.toggle('active', scheme === 'dark');
    document.getElementById('colorSchemeLightBtn')?.classList.toggle('active', scheme === 'light');

    if (!this.state.settings) this.state.settings = {};
    this.state.settings.colorScheme = scheme;
  }

  applyFont(fontName) {
    document.body.dataset.boardFont = fontName;
    ['fontBtnNiagara', 'fontBtnThames', 'fontBtnFuji', 'fontBtnAlps'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.classList.toggle('active', (id === 'fontBtnNiagara' && fontName === 'niagara') ||
          (id === 'fontBtnThames' && fontName === 'thames') ||
          (id === 'fontBtnFuji' && fontName === 'fuji') ||
          (id === 'fontBtnAlps' && fontName === 'alps'));
      }
    });
    if (!this.state.settings) this.state.settings = {};
    this.state.settings.font = fontName;
  }

  applyPostSize(size) {
    document.body.dataset.postSize = size;
    document.getElementById('postSizeStandardBtn')?.classList.toggle('active', size === 'standard');
    document.getElementById('postSizeWideBtn')?.classList.toggle('active', size === 'wide');
    if (!this.state.settings) this.state.settings = {};
    this.state.settings.postSize = size;
  }

  applySectionBarStyle(style) {
    const normalized = ['tab', 'pill', 'underline'].includes(style) ? style : 'tab';
    document.body.dataset.sectionBarStyle = normalized;
    document.getElementById('sectionBarStyleTabBtn')?.classList.toggle('active', normalized === 'tab');
    document.getElementById('sectionBarStylePillBtn')?.classList.toggle('active', normalized === 'pill');
    document.getElementById('sectionBarStyleUnderlineBtn')?.classList.toggle('active', normalized === 'underline');
    if (!this.state.settings) this.state.settings = {};
    this.state.settings.sectionBarStyle = normalized;
  }

  applySectionPostCount(show) {
    const visible = Boolean(show);
    document.body.classList.toggle('hide-section-post-count', !visible);
    document.getElementById('sectionCountOnBtn')?.classList.toggle('active', visible);
    document.getElementById('sectionCountOffBtn')?.classList.toggle('active', !visible);
    if (!this.state.settings) this.state.settings = {};
    this.state.settings.showSectionPostCount = visible;
  }

  applyLayoutFormat(format) {
    const formatNames = {
      wall: 'Wall',
      columns: 'Columns',
      grid: 'Grid',
      table: 'Table',
      free: 'Freeform',
      rows: 'Rows',
      timeline: 'Timeline',
      stream: 'Stream',
      map: 'Map'
    };
    document.body.dataset.layoutFormat = format;
    const displayName = formatNames[format] || (format.charAt(0).toUpperCase() + format.slice(1));
    const label = document.getElementById('currentFormatLabel');
    if (label) label.textContent = displayName;
    const caption = document.getElementById('currentFormatCaption');
    if (caption) caption.textContent = displayName;

    document.querySelectorAll('.format-card-btn').forEach(card => {
      card.classList.toggle('active', card.dataset.format === format);
    });

    if (!this.state.settings) this.state.settings = {};
    this.state.settings.layoutFormat = format;

    if (
      this.boardContainer &&
      this.boardContainer.style.display !== 'none' &&
      Array.isArray(this.state.sections) &&
      !document.body.classList.contains('is-loading-board')
    ) {
      this.renderBoard();
    }
  }

  applyAttribution(show) {
    document.body.classList.toggle('hide-post-attribution', !show);
    const toggle = document.getElementById('settingAuthorTimeToggle');
    if (toggle) {
      toggle.classList.toggle('active', show);
      toggle.setAttribute('aria-checked', show ? 'true' : 'false');
      const thumb = toggle.querySelector('.switch-thumb');
      if (thumb) {
        thumb.innerHTML = show
          ? `<svg class="switch-icon" viewBox="0 0 32 32" height="12" width="12" fill="currentColor"><path d="M11.667 25.333a1.333 1.333 0 0 1-.943-.39l-6.667-6.667a1.333 1.333 0 1 1 1.886-1.886l5.724 5.724 13.057-13.057a1.333 1.333 0 1 1 1.886 1.886l-14 14a1.333 1.333 0 0 1-.943.39z"/></svg>`
          : `<svg class="switch-icon" viewBox="0 0 32 32" height="12" width="12" fill="currentColor"><path d="M23.891 6.667a1.4 1.4 0 0 0-.984.434L16 14.008 9.093 7.101a1.41 1.41 0 0 0-1.798-.186A1.41 1.41 0 0 0 7.1 9.094l6.907 6.907L7.1 22.908a1.399 1.399 0 0 0-.33 1.549 1.42 1.42 0 0 0 .772.772 1.41 1.41 0 0 0 1.55-.33l6.907-6.907 6.907 6.907a1.399 1.399 0 0 0 1.549.33 1.405 1.405 0 0 0 .877-1.319 1.4 1.4 0 0 0-.434-1.002l-6.907-6.907 6.907-6.907a1.411 1.411 0 0 0-1.009-2.427z"/></svg>`;
      }
    }
    if (!this.state.settings) this.state.settings = {};
    this.state.settings.showAuthorAndTime = show;
  }

  applyComments(enabled) {
    document.body.classList.toggle('comments-disabled', !enabled);
    const statusText = document.getElementById('settingCommentsStatus');
    if (statusText) statusText.textContent = enabled ? 'On' : 'Off';
    const toggle = document.getElementById('settingAllowCommentsToggle');
    if (toggle) {
      toggle.classList.toggle('active', enabled);
      toggle.setAttribute('aria-checked', enabled ? 'true' : 'false');
    }
    if (!this.state.settings) this.state.settings = {};
    this.state.settings.commentsEnabled = enabled;
  }

  applyReactionsPreset(preset) {
    const labels = {
      all: 'All emojis',
      heart: 'Heart (❤️)',
      thumbs_up: 'Thumbs up (👍)',
      classic: 'Classic (4 emojis)',
      off: 'Off'
    };
    const lbl = labels[preset] || 'All emojis';
    const btnLabel = document.getElementById('currentEmojiPresetLabel');
    if (btnLabel) btnLabel.textContent = lbl;
    const caption = document.getElementById('currentEmojiPresetCaption');
    if (caption) caption.textContent = lbl;

    document.querySelectorAll('#settingsReactionsSubview .selection-option-card').forEach(card => {
      card.classList.toggle('active', card.dataset.reactions === preset);
    });

    if (!this.state.settings) this.state.settings = {};
    this.state.settings.reactionsPreset = preset;
  }

  applySort(sortType) {
    const labels = {
      manual: 'Drag and drop',
      date_desc: 'Date published',
      date_published: 'Date published',
      date_asc: 'Date published',
      subject_asc: 'Post subject',
      random: 'Random'
    };
    const sortLabel = document.getElementById('currentSortLabel');
    if (sortLabel) sortLabel.textContent = labels[sortType] || 'Drag and drop';

    document.querySelectorAll('#settingsSortSubview .selection-option-card').forEach(card => {
      card.classList.toggle('active', card.dataset.sort === sortType);
    });

    if (!this.state.settings) this.state.settings = {};
    this.state.settings.sortBy = sortType;

    if (sortType === 'subject_asc') {
      this.state.sections?.forEach(sec => {
        sec.cards?.sort((a, b) => (a.title || a.subject || '').localeCompare(b.title || b.subject || ''));
      });
      this.renderBoard();
    } else if (sortType === 'date_desc' || sortType === 'date_published') {
      this.state.sections?.forEach(sec => {
        sec.cards?.sort((a, b) => new Date(b.createdAt || b.created_at || 0) - new Date(a.createdAt || a.created_at || 0));
      });
      this.renderBoard();
    } else if (sortType === 'date_asc') {
      this.state.sections?.forEach(sec => {
        sec.cards?.sort((a, b) => new Date(a.createdAt || a.created_at || 0) - new Date(b.createdAt || b.created_at || 0));
      });
      this.renderBoard();
    } else if (sortType === 'random') {
      this.state.sections?.forEach(sec => {
        sec.cards?.sort(() => Math.random() - 0.5);
      });
      this.renderBoard();
    }
  }

  applyNewPostPosition(pos) {
    document.getElementById('newPostFirstBtn')?.classList.toggle('active', pos === 'first');
    document.getElementById('newPostLastBtn')?.classList.toggle('active', pos === 'last');
    if (!this.state.settings) this.state.settings = {};
    this.state.settings.newPostPosition = pos;
  }

  syncSettingsToCloud() {
    if (this.backend && this.backend.isConnected && this.state.settings) {
      if (!this.state.settings.title) {
        const existingTitle = this.state.board?.title || this.state.title || '';
        if (existingTitle) {
          this.state.settings.title = existingTitle;
        }
      }
      this.backend.updateBoardSettings?.(this.state.settings);
    }
  }

  initWallpaperSubview() {
    const wallpapers = [
      // Colors
      { id: 'pitch-black', name: 'Pitch Black', cat: 'colors', color: '#0a0a0a' },
      { id: 'slate-charcoal', name: 'Slate Charcoal', cat: 'colors', color: '#1e293b' },
      { id: 'pure-white', name: 'Pure White', cat: 'colors', color: '#f8fafc' },
      { id: 'soft-cream', name: 'Soft Cream', cat: 'colors', color: '#fef3c7' },
      { id: 'midnight-blue', name: 'Midnight Blue', cat: 'colors', color: '#0f172a' },
      { id: 'emerald-forest-solid', name: 'Emerald Forest', cat: 'colors', color: '#064e3b' },
      { id: 'crimson-wine', name: 'Crimson Wine', cat: 'colors', color: '#881337' },
      { id: 'royal-purple', name: 'Royal Purple', cat: 'colors', color: '#581c87' },

      // Gradients
      { id: 'aurora', name: 'Aurora Glow', cat: 'gradients', gradient: 'linear-gradient(135deg, rgb(1, 40, 50) 0%, #0d9488 50%, #0284c7 100%)' },
      { id: 'sunset-gradient', name: 'Sunset Horizon', cat: 'gradients', gradient: 'linear-gradient(135deg, #f97316 0%, #e11d48 50%, #7c3aed 100%)' },
      { id: 'neon-gradient', name: 'Neon Cyberpunk', cat: 'gradients', gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #06b6d4 100%)' },
      { id: 'lavender-gradient', name: 'Lavender Mist', cat: 'gradients', gradient: 'linear-gradient(135deg, #e0e7ff 0%, #fae8ff 50%, #fce7f3 100%)' },
      { id: 'ocean-gradient', name: 'Ocean Depths', cat: 'gradients', gradient: 'linear-gradient(135deg, #022c43 0%, #053f5c 50%, #115173 100%)' },
      { id: 'emerald-gradient', name: 'Mint Emerald', cat: 'gradients', gradient: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #10b981 100%)' },

      // Textures & Patterns
      { id: 'brick-wall', name: 'Brick Wall', cat: 'textures', color: '#7f1d1d' },
      { id: 'blackboard', name: 'Blackboard', cat: 'textures', color: '#1c2826' },
      { id: 'corkboard', name: 'Corkboard', cat: 'textures', color: '#b45309' },
      { id: 'blueprint', name: 'Blueprint Grid', cat: 'textures', color: '#1e3a8a' },
      { id: 'dotgrid', name: 'Dot Grid', cat: 'textures', color: '#0f172a' },
      { id: 'graphpaper', name: 'Graph Paper', cat: 'textures', color: '#ffffff' },

      // Photos
      { id: 'starry-night', name: 'Starry Night', cat: 'photos', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=300&q=80' },
      { id: 'mountains', name: 'Mountains', cat: 'photos', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80' },
      { id: 'ocean', name: 'Ocean Beach', cat: 'photos', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80' },
      { id: 'cherry-blossom', name: 'Cherry Blossom', cat: 'photos', img: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=300&q=80' },
      { id: 'city-lights', name: 'City Lights', cat: 'photos', img: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=300&q=80' }
    ];

    const container = document.getElementById('wallpaperCardsContainer');
    if (!container) return;

    const renderGrid = (filterCat = 'all') => {
      container.innerHTML = '';

      if (filterCat === 'custom') {
        const currentWp = this.state.settings?.wallpaper || '';
        const isCurrentCustomUrl =
          typeof currentWp === 'string' &&
          (currentWp.startsWith('http://') || currentWp.startsWith('https://'));
        const currentMode = this.state.settings?.wallpaperMode || 'fill';

        const customBox = document.createElement('div');
        customBox.className = 'custom-wallpaper-panel';
        customBox.innerHTML = `
          <div class="settings-form-group">
            <label class="settings-field-label" for="customWpFileUpload">Upload image to Cloudflare R2</label>
            <input type="file" id="customWpFileUpload" accept="image/*" class="settings-text-input" style="padding: 6px;" />
            <div id="customWpUploadStatus" class="settings-field-hint" style="margin-top: 6px; font-size: 12px; opacity: 0.75;"></div>
          </div>
          <div class="settings-form-group">
            <label class="settings-field-label" for="customWpUrlInput">Or paste image URL</label>
            <div class="settings-input-wrapper with-action">
              <input type="url" id="customWpUrlInput" placeholder="https://example.com/wallpaper.jpg" class="settings-textarea" style="height: 32px;" />
              <button type="button" id="applyCustomWpUrlBtn" class="settings-inline-action-btn">Apply</button>
            </div>
          </div>
          <div class="settings-form-group">
            <label class="settings-field-label">Display mode</label>
            <div class="wallpaper-mode-bar" role="group" aria-label="Custom wallpaper display mode">
              <button type="button" class="wallpaper-mode-btn ${currentMode === 'fill' ? 'active' : ''}" data-wp-mode="fill">Fill</button>
              <button type="button" class="wallpaper-mode-btn ${currentMode === 'tile' ? 'active' : ''}" data-wp-mode="tile">Tile</button>
              <button type="button" class="wallpaper-mode-btn ${currentMode === 'blur' ? 'active' : ''}" data-wp-mode="blur">Blur</button>
            </div>
          </div>
        `;
        container.appendChild(customBox);

        const urlInputEl = customBox.querySelector('#customWpUrlInput');
        if (urlInputEl && isCurrentCustomUrl) {
          urlInputEl.value = currentWp;
        }

        // Bind R2 image upload
        const fileInputEl = customBox.querySelector('#customWpFileUpload');
        const statusEl = customBox.querySelector('#customWpUploadStatus');
        fileInputEl?.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          if (!this.requireAuth('upload a custom wallpaper')) {
            e.target.value = '';
            return;
          }

          if (!file.type || !file.type.startsWith('image/')) {
            this.showToast('Please select a valid image file');
            e.target.value = '';
            return;
          }

          if (file.size > 10 * 1024 * 1024) {
            this.showToast('Wallpaper image must be 10 MB or smaller');
            e.target.value = '';
            return;
          }

          if (!window.padlesR2 || !window.padlesR2.isConfigured()) {
            this.showToast('Cloudflare R2 storage is not configured');
            e.target.value = '';
            return;
          }

          const r2Auth = this.getR2AuthContext();
          if (!r2Auth?.authToken) {
            this.showToast('Please sign in to upload a custom wallpaper');
            e.target.value = '';
            return;
          }

          fileInputEl.disabled = true;
          if (statusEl) statusEl.textContent = `Uploading ${file.name} to Cloudflare R2...`;

          try {
            const uploaded = await window.padlesR2.uploadMedia(file, {
              type: 'image',
              filename: file.name,
              boardId: r2Auth.boardId,
              userId: r2Auth.userId,
              authToken: r2Auth.authToken,
              category: 'board'
            });

            if (urlInputEl) urlInputEl.value = uploaded.url;
            this.applyWallpaper(uploaded.url);
            this.saveState();
            this.syncSettingsToCloud();
            if (statusEl) statusEl.textContent = 'Uploaded to Cloudflare R2 and applied.';
            this.showToast('Custom wallpaper uploaded!');
          } catch (err) {
            console.error('[Padles] Custom wallpaper R2 upload failed:', err);
            if (statusEl) statusEl.textContent = err.message || 'Upload failed';
            this.showToast(`Failed to upload wallpaper: ${err.message || 'Unknown error'}`);
          } finally {
            fileInputEl.disabled = false;
            e.target.value = '';
          }
        });

        // Bind URL apply with http/https validation
        customBox.querySelector('#applyCustomWpUrlBtn')?.addEventListener('click', () => {
          const rawUrl = urlInputEl?.value?.trim();
          if (!rawUrl) {
            this.showToast('Please enter an image URL');
            return;
          }

          let parsedUrl;
          try {
            parsedUrl = new URL(rawUrl);
          } catch {
            this.showToast('Please enter a valid http:// or https:// image URL');
            return;
          }

          if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
            this.showToast('Image URL must start with http:// or https://');
            return;
          }

          const cleanUrl = parsedUrl.href;
          if (urlInputEl) urlInputEl.value = cleanUrl;
          this.applyWallpaper(cleanUrl);
          this.saveState();
          this.syncSettingsToCloud();
          this.showToast('Custom image applied!');
        });

        // Bind Fill / Tile / Blur display mode pills
        customBox.querySelectorAll('.wallpaper-mode-btn').forEach(modeBtn => {
          modeBtn.addEventListener('click', () => {
            const mode = modeBtn.dataset.wpMode || 'fill';
            customBox.querySelectorAll('.wallpaper-mode-btn').forEach(b => b.classList.remove('active'));
            modeBtn.classList.add('active');
            if (!this.state.settings) this.state.settings = {};
            this.state.settings.wallpaperMode = mode;
            const activeWp = this.state.settings.wallpaper || 'aurora';
            this.applyWallpaper(activeWp);
            this.saveState();
            this.syncSettingsToCloud();
          });
        });

        return;
      }

      const grid = document.createElement('div');
      grid.className = 'wallpaper-grid';

      const filtered = filterCat === 'all' ? wallpapers : wallpapers.filter(w => w.cat === filterCat);
      const currentWp = this.state.settings?.wallpaper || 'aurora';

      filtered.forEach(w => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `wallpaper-card-btn ${currentWp === w.id ? 'active' : ''}`;

        const preview = document.createElement('div');
        preview.className = 'wp-card-preview';
        if (w.gradient) preview.style.background = w.gradient;
        else if (w.img) preview.style.backgroundImage = `url("${w.img}")`;
        else if (w.color) preview.style.backgroundColor = w.color;

        const name = document.createElement('div');
        name.className = 'wp-card-name';
        name.textContent = w.name;

        btn.appendChild(preview);
        btn.appendChild(name);

        btn.addEventListener('click', () => {
          document.querySelectorAll('.wallpaper-card-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.applyWallpaper(w.id);
          this.saveState();
          this.syncSettingsToCloud();
          this.showToast(`Wallpaper changed to ${w.name}`);
          this.backToMainSettings();
        });

        grid.appendChild(btn);
      });

      container.appendChild(grid);
    };

    // Category Buttons Filter
    document.querySelectorAll('.wp-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.wp-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGrid(btn.dataset.wpCat);
      });
    });

    renderGrid('all');
  }

  initIconSubview() {
    const emojisTabBtn = document.getElementById('iconTabEmojisBtn');
    const customTabBtn = document.getElementById('iconTabCustomBtn');
    const emojisPanel = document.getElementById('iconTabEmojisContent');
    const customPanel = document.getElementById('iconTabCustomContent');

    emojisTabBtn?.addEventListener('click', () => {
      emojisTabBtn.classList.add('active');
      emojisTabBtn.setAttribute('aria-selected', 'true');
      customTabBtn?.classList.remove('active');
      customTabBtn?.setAttribute('aria-selected', 'false');
      if (emojisPanel) emojisPanel.hidden = false;
      if (customPanel) customPanel.hidden = true;
    });

    customTabBtn?.addEventListener('click', () => {
      customTabBtn.classList.add('active');
      customTabBtn.setAttribute('aria-selected', 'true');
      emojisTabBtn?.classList.remove('active');
      emojisTabBtn?.setAttribute('aria-selected', 'false');
      if (customPanel) customPanel.hidden = false;
      if (emojisPanel) emojisPanel.hidden = true;
    });

    const emojiCategories = [
      {
        title: 'Smileys & Emotion',
        emojis: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😋', '😛', '😜', '🤪', '🤓', '😎', '🥳', '🤗', '🤔', '🤐', '🤫', '🤭', '😴', '🥺', '😳', '🤯', '😭', '😤', '😡']
      },
      {
        title: 'Animals & Nature',
        emojis: ['🌸', '🌹', '🌺', '🌻', '🌼', '🌷', '🌱', '🌲', '🌳', '🌴', '🍀', '🍁', '🍂', '🍄', '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🦋', '🐝', '🦄', '🐬', '🐙', '🦅', '🦉']
      },
      {
        title: 'Food & Drinks',
        emojis: ['🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍒', '🍑', '🍍', '🍕', '🍔', '🍟', '🥪', '🌮', '🍣', '🍩', '🍪', '🎂', '☕', '🍵', '🧃', '🥤', '🍺', '🍷', '🥂', '🍿', '🧁', '🍦', '🍫']
      },
      {
        title: 'Activities',
        emojis: ['⚽', '🏀', '🏈', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🥊', '🥋', '🎯', '🎮', '🎲', '🎳', '🎨', '🎬', '🎤', '🎧', '🎸', '🎹', '🎺', '🎻', '🎟️', '🏆', '🥇', '🥈', '🥉', '🚴', '🏊', '🧗', '🏄']
      },
      {
        title: 'Travel & Places',
        emojis: ['✈️', '🚀', '🛸', '🛰️', '🚁', '🚂', '🚆', '🚇', '🚗', '🚕', '🚙', '🚌', '🏎️', '⛵', '🚢', '⚓', '🏖️', '🏝️', '🏕️', '🌋', '🗻', '🏔️', '🏛️', '🏰', '🗼', '🗽', '🎡', '🎢', '🗺️', '🧭', '🌍', '🌎']
      },
      {
        title: 'Objects',
        emojis: ['💡', '📚', '📖', '🔬', '🔭', '🧪', '🧲', '⚡', '💻', '🖥️', '⌨️', '📱', '🔋', '⚙️', '🧰', '📝', '✏️', '✒️', '🔍', '🔎', '🔑', '🔒', '📦', '🎁', '🔔', '📢', '⏱️', '⏰', '📅', '📌', '📎', '✂️']
      },
      {
        title: 'Symbols',
        emojis: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '⚛️', '✅', '❇️', '✳️', '🌐', '🌀', '💫', '🌈', '☀️', '🌙', '⭐', '💯']
      },
      {
        title: 'Flags',
        emojis: ['🏁', '🚩', '🎌', '🏴', '🏳️', '🏳️‍🌈', '🏳️‍⚧️', '🇺🇸', '🇬🇧', '🇨🇦', '🇦🇺', '🇩🇪', '🇫🇷', '🇯🇵', '🇰🇷', '🇮🇳', '🇧🇷', '🇲🇽', '🇸🇬', '🇮🇩', '🇲🇾', '🇵🇭', '🇹🇭', '🇻🇳', '🇪🇸', '🇮🇹', '🇳🇱', '🇸🇪', '🇨🇭', '🇳🇴', '🇩🇰', '🇫🇮']
      },
      {
        title: 'Science & STEM',
        emojis: ['🔬', '🔭', '🧪', '🧫', '🧬', '⚗️', '⚛️', '🧲', '⚡', '🔋', '💡', '🌡️', '🩺', '💊', '💉', '🩸', '🩻', '🧠', '🦠', '🪐', '🌌', '☄️', '🛰️', '🚀', '🌍', '🌋', '🌊', '📐', '📏', '🧮', '📊', '📈', '🤖', '📡', '🧭', '⚙️']
      }
    ];

    const gridContainer = document.getElementById('iconPickerGrid');
    if (!gridContainer) return;

    const setBoardIcon = (iconVal) => {
      if (!this.state.settings) this.state.settings = {};
      this.state.settings.icon = iconVal;
      this.applyBoardIcon(iconVal);

      this.saveState();
      this.syncSettingsToCloud();
      this.showToast(iconVal ? 'Board icon updated' : 'Board icon removed');
      this.backToMainSettings();
    };

    const renderEmojis = (searchFilter = '') => {
      gridContainer.innerHTML = '';
      const filter = searchFilter.toLowerCase().trim();
      const currentIcon = this.state.settings?.icon || '';

      emojiCategories.forEach((cat, catIdx) => {
        const filtered = filter ? cat.emojis.filter(e => e.includes(filter)) : cat.emojis;
        if (filtered.length === 0) return;

        const block = document.createElement('div');
        block.className = 'emoji-category-block';
        block.dataset.catIndex = catIdx;

        const title = document.createElement('div');
        title.className = 'emoji-cat-title';
        title.textContent = cat.title;
        block.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'emoji-grid';

        filtered.forEach(emoji => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'emoji-item-btn';
          if (currentIcon === emoji) btn.classList.add('selected');
          btn.textContent = emoji;

          btn.addEventListener('click', () => {
            setBoardIcon(emoji);
          });

          grid.appendChild(btn);
        });

        block.appendChild(grid);
        gridContainer.appendChild(block);
      });
    };

    // Category navigation click to jump
    document.querySelectorAll('.emoji-cat-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.emoji-cat-nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const idx = btn.dataset.catIndex;
        const targetBlock = gridContainer.querySelector(`.emoji-category-block[data-cat-index="${idx}"]`);
        if (targetBlock) {
          targetBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // None button clears icon
    document.getElementById('iconPickerNoneBtn')?.addEventListener('click', () => {
      setBoardIcon('');
    });

    // Search filter
    document.getElementById('iconPickerSearchInput')?.addEventListener('input', (e) => {
      renderEmojis(e.target.value);
    });

    // Custom tab actions
    document.getElementById('customIconSearchWebBtn')?.addEventListener('click', async () => {
      const q = window.prompt('Search web for an icon (keyword or image URL):');
      const query = q?.trim();
      if (!query) return;

      if (query.startsWith('http://') || query.startsWith('https://')) {
        try {
          const parsed = new URL(query);
          if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            setBoardIcon(parsed.href);
            return;
          }
        } catch {
          this.showToast('Please enter a valid http:// or https:// image URL');
          return;
        }
      }

      this.showToast(`Searching images for "${query}"...`);
      try {
        const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=128&format=json&origin=*&gsrsearch=${encodeURIComponent(query)}`;
        const res = await fetch(apiUrl);
        const data = await res.json();
        const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
        const thumbUrl = pages[0]?.imageinfo?.[0]?.thumburl || pages[0]?.imageinfo?.[0]?.url || '';
        if (thumbUrl) {
          setBoardIcon(thumbUrl);
        } else {
          this.showToast('No web image found for that query');
        }
      } catch (err) {
        console.warn('[Padles] Icon web search failed:', err);
        this.showToast('Web image search failed');
      }
    });

    document.getElementById('customIconUploadBtn')?.addEventListener('click', () => {
      if (!this.requireAuth('upload a custom board icon')) return;
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = 'image/*';
      inp.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type || !file.type.startsWith('image/')) {
          this.showToast('Please select a valid image file');
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
          this.showToast('Icon image must be 5 MB or smaller');
          return;
        }
        this.showToast('Resizing and uploading icon to Cloudflare R2...');
        try {
          const url = await this.uploadBoardIconToR2(file, file.name);
          if (url) setBoardIcon(url);
        } catch (err) {
          console.error('[Padles] Custom icon R2 upload failed:', err);
          this.showToast(err.message || 'Failed to upload board icon');
        }
      };
      inp.click();
    });

    document.getElementById('customIconTakePhotoBtn')?.addEventListener('click', () => {
      if (!this.requireAuth('take a photo for board icon')) return;
      this._pendingIconCallback = (url) => setBoardIcon(url);
      this.openAvRecorderModal('photo');
    });

    document.getElementById('customIconDrawBtn')?.addEventListener('click', () => {
      if (!this.requireAuth('draw a board icon')) return;
      this._pendingIconCallback = (url) => setBoardIcon(url);
      this.openDrawModal();
    });

    document.getElementById('customIconLinkBtn')?.addEventListener('click', () => {
      const raw = window.prompt('Enter image URL for board icon (https://...):');
      const trimmed = raw?.trim();
      if (!trimmed) return;
      try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          this.showToast('Icon URL must start with http:// or https://');
          return;
        }
        setBoardIcon(parsed.href);
      } catch {
        this.showToast('Please enter a valid http:// or https:// image URL');
      }
    });

    renderEmojis('');
  }

  applyBoardIcon(iconVal) {
    const icon = iconVal || '';
    const isImage =
      typeof icon === 'string' &&
      (icon.startsWith('http://') || icon.startsWith('https://') || icon.startsWith('data:image'));

    const iconEl = document.getElementById('boardIcon');
    if (iconEl) {
      if (isImage) {
        const safeIconUrl = this.sanitizeUrl(icon);
        if (safeIconUrl) {
          iconEl.innerHTML = `<img src="${safeIconUrl}" style="width: 24px; height: 24px; border-radius: 6px; object-fit: cover; vertical-align: middle;" alt="Board icon" />`;
        } else {
          iconEl.textContent = '';
        }
      } else {
        iconEl.textContent = icon;
      }
      iconEl.style.display = icon ? 'inline-block' : 'none';
    }

    const displayLabel = icon ? (isImage ? 'Custom image' : icon) : 'None';
    const iconDisplay = document.getElementById('settingCurrentIconDisplay');
    if (iconDisplay) iconDisplay.textContent = displayLabel;
    const iconTitle = document.getElementById('icon-panel-title');
    if (iconTitle) iconTitle.textContent = icon ? (isImage ? 'Custom image' : icon) : 'No icon';
  }

  async resizeImageToIconBlob(fileOrBlob, maxDim = 256) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const objUrl = URL.createObjectURL(fileOrBlob);
      img.onload = () => {
        URL.revokeObjectURL(objUrl);
        let { width, height } = img;
        if (!width || !height) {
          resolve(fileOrBlob);
          return;
        }
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(fileOrBlob);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (outBlob) => resolve(outBlob || fileOrBlob),
          'image/png',
          0.92
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(objUrl);
        reject(new Error('Invalid image file'));
      };
      img.src = objUrl;
    });
  }

  async uploadBoardIconToR2(fileOrBlob, filename = 'board-icon.png') {
    if (!this.requireAuth('upload a custom board icon')) {
      return null;
    }
    if (fileOrBlob.size > 5 * 1024 * 1024) {
      throw new Error('Icon image must be 5 MB or smaller');
    }
    if (!window.padlesR2 || !window.padlesR2.isConfigured()) {
      throw new Error('Cloudflare R2 storage is not configured');
    }
    const r2Auth = this.getR2AuthContext();
    if (!r2Auth?.authToken) {
      throw new Error('Please sign in to upload a custom board icon');
    }
    const resizedBlob = await this.resizeImageToIconBlob(fileOrBlob, 256);
    const outName = filename.replace(/\.[^.]+$/, '') + '.png';
    const uploaded = await window.padlesR2.uploadMedia(resizedBlob, {
      type: 'image',
      filename: outName,
      boardId: r2Auth.boardId,
      userId: r2Auth.userId,
      authToken: r2Auth.authToken,
      category: 'board'
    });
    return uploaded.url;
  }

  initFormatSubview() {
    document.querySelectorAll('.format-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const format = btn.dataset.format;
        this.applyLayoutFormat(format);
        this.saveState();
        this.syncSettingsToCloud();
        this.showToast(`Layout format changed to ${format}`);
        this.backToMainSettings();
      });
    });
  }

  initSortSubview() {
    document.querySelectorAll('#settingsSortSubview .selection-option-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const sort = btn.dataset.sort;
        this.applySort(sort);
        this.saveState();
        this.syncSettingsToCloud();
        this.showToast('Sort order updated');
        this.backToMainSettings();
      });
    });
  }

  initReactionsSubview() {
    document.querySelectorAll('#settingsReactionsSubview .selection-option-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.reactions;
        this.applyReactionsPreset(preset);
        this.saveState();
        this.syncSettingsToCloud();
        this.showToast('Reactions preset updated');
        this.backToMainSettings();
      });
    });
  }

  initCommentsSubview() {
    document.getElementById('settingAllowCommentsToggle')?.addEventListener('click', () => {
      const current = !(this.state.settings?.commentsEnabled === false);
      this.applyComments(!current);
      this.saveState();
      this.syncSettingsToCloud();
    });
  }

  /* ========================================================================
     4. More Options Drawer
     ======================================================================== */

  initMoreDrawer() {
    this.moreDrawer = document.getElementById('moreDrawer');
    document.getElementById('moreBtn')?.addEventListener('click', () => this.openMoreDrawer());
    document.getElementById('closeMoreDrawerBtn')?.addEventListener('click', () => this.closeMoreDrawer());
    this.moreDrawer?.addEventListener('click', (e) => {
      if (e.target === this.moreDrawer) this.closeMoreDrawer();
    });

    // Quick Action Tiles
    document.getElementById('moreQuickShareBtn')?.addEventListener('click', () => {
      this.closeMoreDrawer();
      this.openShareDrawer();
    });

    document.getElementById('moreQuickRemakeBtn')?.addEventListener('click', () => this.remakeBoard());
    document.getElementById('moreRemakeItem')?.addEventListener('click', () => this.remakeBoard());

    document.getElementById('moreQuickActivityBtn')?.addEventListener('click', () => {
      this.closeMoreDrawer();
      this.showToast('Recent activity: Board updated with Supabase Realtime');
    });

    document.getElementById('moreQuickSlideshowBtn')?.addEventListener('click', () => {
      this.closeMoreDrawer();
      this.openSlideshow();
    });

    document.getElementById('moreQuickSettingsBtn')?.addEventListener('click', () => {
      this.closeMoreDrawer();
      this.openSettingsDrawer();
    });

    document.getElementById('moreFullscreenItem')?.addEventListener('click', () => {
      this.closeMoreDrawer();
      this.toggleFullscreen();
    });

    document.getElementById('morePrintItem')?.addEventListener('click', () => {
      this.closeMoreDrawer();
      window.print();
    });

    document.getElementById('moreClearPostsItem')?.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear all posts from this board?')) {
        this.state.sections.forEach(sec => sec.cards = []);
        this.saveState();
        this.renderBoard();
        this.closeMoreDrawer();
        this.showToast('All posts cleared');
      }
    });
  }

  openMoreDrawer() {
    this.closeAllDrawers();
    if (this.moreDrawer) this.moreDrawer.hidden = false;
  }

  closeMoreDrawer() {
    if (this.moreDrawer) this.moreDrawer.hidden = true;
  }

  closeAllDrawers() {
    if (this.shareDrawer) this.shareDrawer.hidden = true;
    if (this.settingsDrawer) this.settingsDrawer.hidden = true;
    if (this.moreDrawer) this.moreDrawer.hidden = true;
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => { });
    } else {
      document.exitFullscreen().catch(() => { });
    }
  }

  remakeBoard() {
    if (confirm('Create a clean remake clone of this board?')) {
      const clonedState = JSON.parse(JSON.stringify(this.state));
      clonedState.boardTitle = (this.state.boardTitle || 'Board') + ' (Remake)';
      this.state = clonedState;
      this.saveState();
      this.renderBoard();
      this.closeMoreDrawer();
      this.showToast('Board remade successfully!');
    }
  }

  generateQrSvg(url) {
    return `<svg width="140" height="140" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="33" height="33" fill="white"/>
      <rect x="2" y="2" width="7" height="7" fill="black"/>
      <rect x="3" y="3" width="5" height="5" fill="white"/>
      <rect x="4" y="4" width="3" height="3" fill="black"/>
      <rect x="24" y="2" width="7" height="7" fill="black"/>
      <rect x="25" y="3" width="5" height="5" fill="white"/>
      <rect x="26" y="4" width="3" height="3" fill="black"/>
      <rect x="2" y="24" width="7" height="7" fill="black"/>
      <rect x="3" y="25" width="5" height="5" fill="white"/>
      <rect x="4" y="26" width="3" height="3" fill="black"/>
      <rect x="20" y="20" width="5" height="5" fill="black"/>
      <rect x="21" y="21" width="3" height="3" fill="white"/>
      <rect x="22" y="22" width="1" height="1" fill="black"/>
      <line x1="9" y1="5" x2="23" y2="5" stroke="black" stroke-dasharray="1,1"/>
      <line x1="5" y1="9" x2="5" y2="23" stroke="black" stroke-dasharray="1,1"/>
      <rect x="11" y="2" width="2" height="2" fill="black"/>
      <rect x="15" y="2" width="1" height="2" fill="black"/>
      <rect x="18" y="2" width="2" height="1" fill="black"/>
      <rect x="10" y="7" width="3" height="2" fill="black"/>
      <rect x="14" y="8" width="2" height="2" fill="black"/>
      <rect x="18" y="7" width="2" height="1" fill="black"/>
      <rect x="11" y="11" width="2" height="2" fill="black"/>
      <rect x="15" y="12" width="3" height="1" fill="black"/>
      <rect x="20" y="10" width="2" height="2" fill="black"/>
      <rect x="25" y="11" width="1" height="2" fill="black"/>
      <rect x="28" y="12" width="3" height="2" fill="black"/>
      <rect x="10" y="15" width="2" height="2" fill="black"/>
      <rect x="13" y="16" width="3" height="1" fill="black"/>
      <rect x="18" y="15" width="2" height="3" fill="black"/>
      <rect x="22" y="16" width="2" height="1" fill="black"/>
      <rect x="27" y="15" width="2" height="2" fill="black"/>
      <rect x="11" y="24" width="2" height="2" fill="black"/>
      <rect x="15" y="25" width="2" height="2" fill="black"/>
      <rect x="27" y="24" width="3" height="2" fill="black"/>
      <rect x="10" y="28" width="3" height="2" fill="black"/>
      <rect x="16" y="29" width="2" height="2" fill="black"/>
      <rect x="26" y="28" width="2" height="2" fill="black"/>
    </svg>`;
  }

  filterBoard(query) {
    const q = query.trim().toLowerCase();
    document.querySelectorAll('.padlet-card').forEach(cardEl => {
      if (q === '' || cardEl.innerText.toLowerCase().includes(q)) {
        cardEl.classList.remove('is-dimmed');
      } else {
        cardEl.classList.add('is-dimmed');
      }
    });
  }

  showToast(message) {
    if (!this.toastEl) return;
    this.toastEl.textContent = message;
    this.toastEl.classList.add('show');
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.toastEl.classList.remove('show');
    }, 2200);
  }

  /* ========================================================================
     Supabase Cloud Backend & Realtime Integration
     ======================================================================== */

  initCloudBackendUI() {
    if (!this.backend) return;

    // Load initial values into modal inputs
    const savedUrl = localStorage.getItem('padles_supabase_url') || window.PADLES_SUPABASE_CONFIG?.url || '';
    const savedKey = localStorage.getItem('padles_supabase_anon_key') || window.PADLES_SUPABASE_CONFIG?.anonKey || '';
    const boardId = this.backend.activeBoardId || 'board-default-physics';

    if (this.supabaseUrlInput) this.supabaseUrlInput.value = savedUrl;
    if (this.supabaseKeyInput) this.supabaseKeyInput.value = savedKey;
    if (this.supabaseBoardIdInput) this.supabaseBoardIdInput.value = boardId;

    const r2EndpointInput = document.getElementById('r2EndpointInput');
    const r2PublicCdnInput = document.getElementById('r2PublicCdnInput');
    const savedR2Endpoint = localStorage.getItem('padles_r2_upload_endpoint') || window.PADLES_R2_CONFIG?.uploadEndpoint || '';
    const savedR2Cdn = localStorage.getItem('padles_r2_public_cdn') || window.PADLES_R2_CONFIG?.publicCdnBase || '';
    if (r2EndpointInput) r2EndpointInput.value = savedR2Endpoint;
    if (r2PublicCdnInput) r2PublicCdnInput.value = savedR2Cdn;

    // Set initial status UI
    this.updateCloudStatusUI(this.backend.isConnected, this.backend.isConnected ? 'Supabase Live' : 'Local Mode');

    // Listen to backend status events
    this.backend.on('statusChange', ({ connected, message }) => {
      this.updateCloudStatusUI(connected, connected ? 'Supabase Live' : 'Local Mode');
      if (this.modalStatusLabel) {
        this.modalStatusLabel.textContent = `Status: ${message || (connected ? 'Connected to Supabase Cloud' : 'Local Storage mode (Offline)')}`;
      }
      if (connected) {
        if (this.dashboardView && !this.dashboardView.hidden) {
          this.renderDashboardBoards();
        } else {
          this.syncFromCloud();
        }
      }
    });

    // Listen to presence events
    this.backend.on('presenceUpdated', (collaborators) => {
      this.renderCollaborators(collaborators);
    });

    // Listen to Realtime database changes
    this.backend.on('postChanged', (payload) => {
      this.handleRealtimePostChange(payload);
    });

    this.backend.on('sectionChanged', (payload) => {
      this.handleRealtimeSectionChange(payload);
    });

    // Header Cloud Button opens modal
    if (this.cloudSyncBtn) {
      this.cloudSyncBtn.addEventListener('click', () => {
        this.openCloudSettingsModal();
      });
    }

    // Modal Close button
    if (this.closeCloudSettingsBtn) {
      this.closeCloudSettingsBtn.addEventListener('click', () => {
        this.closeCloudSettingsModal();
      });
    }

    // Click backdrop to close
    if (this.cloudSettingsModal) {
      this.cloudSettingsModal.addEventListener('click', (e) => {
        if (e.target === this.cloudSettingsModal) {
          this.closeCloudSettingsModal();
        }
      });
    }

    // Toggle API Key visibility
    if (this.toggleKeyVisibilityBtn && this.supabaseKeyInput) {
      this.toggleKeyVisibilityBtn.addEventListener('click', () => {
        const isPw = this.supabaseKeyInput.type === 'password';
        this.supabaseKeyInput.type = isPw ? 'text' : 'password';
        this.toggleKeyVisibilityBtn.textContent = isPw ? '🔒' : '👁';
      });
    }

    // Test Connection Button
    if (this.testConnectionBtn) {
      this.testConnectionBtn.addEventListener('click', async () => {
        const url = (this.supabaseUrlInput?.value || '').trim();
        const key = (this.supabaseKeyInput?.value || '').trim();
        if (!url || !key) {
          this.showToast('Please enter both Supabase URL and Anon Key');
          return;
        }

        this.testConnectionBtn.textContent = 'Testing...';
        this.testConnectionBtn.disabled = true;

        const res = await this.backend.testConnection(url, key);
        this.testConnectionBtn.textContent = 'Test Connection';
        this.testConnectionBtn.disabled = false;

        if (res.success) {
          this.showToast('Connection verified successfully!');
          if (this.modalStatusLabel) this.modalStatusLabel.textContent = 'Status: Verified & Reachable!';
          if (this.modalStatusDot) {
            this.modalStatusDot.className = 'status-indicator-dot connected';
          }
        } else {
          this.showToast(`Test failed: ${res.error}`);
          if (this.modalStatusLabel) this.modalStatusLabel.textContent = `Status: Error - ${res.error}`;
          if (this.modalStatusDot) {
            this.modalStatusDot.className = 'status-indicator-dot disconnected';
          }
        }
      });
    }

    // Form Submit: Save & Connect
    if (this.cloudConfigForm) {
      this.cloudConfigForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const url = (this.supabaseUrlInput?.value || '').trim();
        const key = (this.supabaseKeyInput?.value || '').trim();
        const bId = (this.supabaseBoardIdInput?.value || 'board-default-physics').trim();

        if (!url || !key) {
          this.showToast('Please enter both Project URL and Anon Key');
          return;
        }

        this.backend.activeBoardId = bId;
        const connectBtn = document.getElementById('saveConnectBtn');
        if (connectBtn) connectBtn.disabled = true;

        this.showToast('Connecting to Supabase...');
        const res = await this.backend.connect(url, key, true);
        if (connectBtn) connectBtn.disabled = false;

        // Save Cloudflare R2 Media Storage Configuration
        const r2EndpointInput = document.getElementById('r2EndpointInput');
        const r2PublicCdnInput = document.getElementById('r2PublicCdnInput');
        const r2Ep = (r2EndpointInput?.value || '').trim();
        const r2CdnVal = (r2PublicCdnInput?.value || '').trim();
        if (window.padlesR2) {
          window.padlesR2.configure(r2Ep, r2CdnVal);
        }

        if (res.success) {
          this.closeCloudSettingsModal();
          this.showToast('Connected to Supabase! Syncing data...');
          await this.syncFromCloud();
        } else {
          this.showToast(`Connection failed: ${res.error}`);
        }
      });
    }

    // Disconnect Button
    if (this.disconnectCloudBtn) {
      this.disconnectCloudBtn.addEventListener('click', () => {
        this.backend.disconnect();
        if (this.supabaseUrlInput) this.supabaseUrlInput.value = '';
        if (this.supabaseKeyInput) this.supabaseKeyInput.value = '';
        if (window.padlesR2) {
          window.padlesR2.configure('', '');
          const r2EndpointInput = document.getElementById('r2EndpointInput');
          const r2PublicCdnInput = document.getElementById('r2PublicCdnInput');
          if (r2EndpointInput) r2EndpointInput.value = '';
          if (r2PublicCdnInput) r2PublicCdnInput.value = '';
        }
        this.updateCloudStatusUI(false, 'Local Mode');
        this.showToast('Disconnected. Running in local storage mode.');
      });
    }

    // Push Local to Cloud Button
    if (this.pushLocalToCloudBtn) {
      this.pushLocalToCloudBtn.addEventListener('click', async () => {
        if (!this.backend || !this.backend.isConnected) {
          this.showToast('Please connect to Supabase first.');
          return;
        }

        try {
          this.pushLocalToCloudBtn.textContent = 'Pushing...';
          this.pushLocalToCloudBtn.disabled = true;
          await this.backend.pushLocalStateToCloud(this.state, this.backend.activeBoardId);
          this.showToast('Local board state pushed to Supabase!');
        } catch (err) {
          this.showToast(`Push failed: ${err.message}`);
        } finally {
          this.pushLocalToCloudBtn.textContent = 'Push Local to Cloud ⬆';
          this.pushLocalToCloudBtn.disabled = false;
        }
      });
    }

    // Guide Accordion Toggle
    if (this.guideAccordionToggle && this.guideAccordionContent) {
      this.guideAccordionToggle.addEventListener('click', () => {
        const isHidden = this.guideAccordionContent.hidden;
        this.guideAccordionContent.hidden = !isHidden;
        const icon = document.getElementById('guideAccordionIcon');
        if (icon) {
          icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
        }
      });
    }

    // Copy Schema Path Button
    if (this.copySchemaPathBtn) {
      this.copySchemaPathBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText('supabase/schema.sql');
        this.copySchemaPathBtn.textContent = 'Copied!';
        setTimeout(() => {
          if (this.copySchemaPathBtn) this.copySchemaPathBtn.textContent = 'Copy Path';
        }, 1500);
      });
    }
  }

  openCloudSettingsModal() {
    if (!this.cloudSettingsModal) return;
    this.cloudSettingsModal.hidden = false;
    if (this.backend) {
      if (this.backend.envConfig) {
        if (this.supabaseUrlInput && !this.supabaseUrlInput.value) this.supabaseUrlInput.value = this.backend.envConfig.url;
        if (this.supabaseKeyInput && !this.supabaseKeyInput.value) this.supabaseKeyInput.value = this.backend.envConfig.anonKey;
        if (this.supabaseBoardIdInput) this.supabaseBoardIdInput.value = this.backend.envConfig.boardId || this.backend.activeBoardId;
      }
      const isConn = this.backend.isConnected;
      if (this.modalStatusDot) {
        this.modalStatusDot.className = `status-indicator-dot ${isConn ? 'connected' : 'disconnected'}`;
      }
      if (this.modalStatusLabel) {
        const sourceText = this.backend.envSource ? ` (via ${this.backend.envSource})` : '';
        this.modalStatusLabel.textContent = `Status: ${isConn ? `Connected to Supabase Cloud${sourceText}` : 'Local Storage mode (Offline)'}`;
      }
    }
  }

  closeCloudSettingsModal() {
    if (this.cloudSettingsModal) {
      this.cloudSettingsModal.hidden = true;
    }
  }

  updateCloudStatusUI(connected, label = '') {
    if (this.cloudStatusDot) {
      this.cloudStatusDot.className = `status-indicator-dot ${connected ? 'connected' : 'disconnected'}`;
    }
    if (this.cloudStatusText) {
      this.cloudStatusText.textContent = label || (connected ? 'Supabase Live' : 'Local Mode');
    }
    if (this.modalStatusDot) {
      this.modalStatusDot.className = `status-indicator-dot ${connected ? 'connected' : 'disconnected'}`;
    }
    if (this.modalStatusLabel) {
      this.modalStatusLabel.textContent = `Status: ${connected ? 'Connected to Supabase Cloud' : 'Local Storage mode (Offline)'}`;
    }
  }

  renderCollaborators(collaborators) {
    if (!this.collaboratorsStrip) return;
    this.collaboratorsStrip.innerHTML = '';

    const seen = new Set();
    const unique = [];
    (collaborators || []).forEach(c => {
      if (c && c.id && !seen.has(c.id)) {
        seen.add(c.id);
        unique.push(c);
      }
    });

    unique.forEach(c => {
      const badge = document.createElement('div');
      badge.className = 'collaborator-avatar-badge';
      badge.title = `${c.name || 'Collaborator'} (Online)`;
      if (c.avatar) {
        badge.innerHTML = `<img src="${this.escapeHtml(c.avatar)}" alt="${this.escapeHtml(c.name || '')}" />`;
      } else {
        badge.textContent = (c.name || 'C').charAt(0).toUpperCase();
        badge.style.backgroundColor = c.color || '#ff1f6d';
      }
      this.collaboratorsStrip.appendChild(badge);
    });
  }

  async syncFromCloud(targetBoardId = null) {
    if (!this.backend || !this.backend.isConnected) return false;
    const boardId = targetBoardId || this.currentBoardId || this.backend.activeBoardId || 'board-default-physics';
    this.backend.activeBoardId = boardId;
    try {
      const cloudData = await this.backend.loadBoard(boardId);
      if (cloudData) {
        const localDrafts = this.state?.drafts || [];
        this.state = cloudData;
        this.state.drafts = localDrafts;
        this.renderBoard();
        this.renderDraftsDock();
        return true;
      }
    } catch (err) {
      console.warn('Error during cloud sync:', err);
      this.showToast('Failed to load board from Supabase.');
    }
    return false;
  }

  handleRealtimePostChange(payload) {
    const { eventType, new: newRecord, old: oldRecord } = payload;
    if (eventType === 'INSERT') {
      const existing = this.findCardById(newRecord.id);
      if (existing) return;

      const targetSection = this.state.sections.find(s => s.id === newRecord.section_id);
      if (targetSection) {
        const card = {
          id: newRecord.id,
          title: newRecord.title || '',
          pinned: !!newRecord.pinned,
          type: newRecord.type || 'text',
          color: newRecord.color || 'white',
          content: newRecord.content || (newRecord.body ? { body: newRecord.body } : null),
          attachment: newRecord.attachment || null,
          customFieldValues: newRecord.custom_field_values || {},
          reactions: newRecord.reactions_count || 0,
          hasReacted: false,
          rank: newRecord.rank || 1000.0,
          comments: []
        };
        targetSection.cards.push(card);
        this.saveState();
        this.renderBoard();
        this.showToast('New post received from collaborator!');
      }
    } else if (eventType === 'UPDATE') {
      const data = this.findCardAndSection(newRecord.id);
      if (!data) return;
      const { card, section } = data;

      card.title = newRecord.title || '';
      card.color = newRecord.color || 'white';
      card.type = newRecord.type || 'text';
      card.content = newRecord.content || (newRecord.body ? { body: newRecord.body } : null);
      card.attachment = newRecord.attachment || null;
      card.customFieldValues = newRecord.custom_field_values || {};
      card.pinned = !!newRecord.pinned;
      card.reactions = newRecord.reactions_count || 0;
      if (typeof newRecord.rank === 'number') card.rank = newRecord.rank;

      if (newRecord.section_id && newRecord.section_id !== section.id) {
        section.cards = section.cards.filter(c => c.id !== card.id);
        const newSec = this.state.sections.find(s => s.id === newRecord.section_id);
        if (newSec) newSec.cards.push(card);
      }

      this.saveState();
      this.renderBoard();
    } else if (eventType === 'DELETE') {
      const data = this.findCardAndSection(oldRecord.id);
      if (!data) return;
      data.section.cards = data.section.cards.filter(c => c.id !== oldRecord.id);
      this.saveState();
      this.renderBoard();
    }
  }

  handleRealtimeSectionChange(payload) {
    const { eventType, new: newRecord, old: oldRecord } = payload;
    if (eventType === 'INSERT') {
      if (this.state.sections.some(s => s.id === newRecord.id)) return;
      this.state.sections.push({
        id: newRecord.id,
        title: newRecord.title,
        rank: newRecord.rank || 1000.0,
        isDefault: !!newRecord.is_default,
        cards: []
      });
      this.saveState();
      this.renderBoard();
      this.updateSectionSelectorUI();
    } else if (eventType === 'UPDATE') {
      const sec = this.state.sections.find(s => s.id === newRecord.id);
      if (sec) {
        sec.title = newRecord.title;
        if (typeof newRecord.rank === 'number') sec.rank = newRecord.rank;
        this.saveState();
        this.renderBoard();
        this.updateSectionSelectorUI();
      }
    } else if (eventType === 'DELETE') {
      this.state.sections = this.state.sections.filter(s => s.id !== oldRecord.id);
      this.saveState();
      this.renderBoard();
      this.updateSectionSelectorUI();
    }
  }

  /* ========================================================================
     Authentic Padlet Auth System (Modal Dialog + Standalone View)
     ======================================================================== */

  initAuthSystem() {
    this.authMode = 'login'; // 'login' | 'signup'

    // Update UI based on initial backend user (or logged-out guest)
    this.updateAuthUI(this.backend?.currentUser || null);

    // Listen for auth state transitions
    if (this.backend) {
      this.backend.on('authStateChange', ({ user }) => {
        this.updateAuthUI(user);
      });
    }

    // Topbar Buttons
    if (this.topbarLoginBtn) {
      this.topbarLoginBtn.addEventListener('click', () => this.openAuthModal('login'));
    }
    if (this.topbarSignupBtn) {
      this.topbarSignupBtn.addEventListener('click', () => this.openAuthModal('signup'));
    }

    // Avatar Button
    if (this.guestAvatarAnchor) {
      this.guestAvatarAnchor.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.backend && this.backend.isAuthenticated()) {
          this.toggleUserAccountDropdown('right');
        } else {
          this.openAuthModal('login');
        }
      });
    }

    // Account Dropdown Buttons
    if (this.accountMenuProfileBtn) {
      this.accountMenuProfileBtn.addEventListener('click', () => {
        this.toggleUserAccountDropdown(false);
        const newName = prompt('Enter display name:', this.backend.currentUser?.name || '');
        if (newName && newName.trim()) {
          this.backend.updateProfile({ full_name: newName.trim() });
          this.showToast('Profile updated!');
        }
      });
    }

    if (this.accountMenuCloudBtn) {
      this.accountMenuCloudBtn.addEventListener('click', () => {
        this.toggleUserAccountDropdown(false);
        if (this.cloudSettingsModal) this.cloudSettingsModal.hidden = false;
      });
    }

    if (this.accountMenuLogoutBtn) {
      this.accountMenuLogoutBtn.addEventListener('click', async () => {
        this.toggleUserAccountDropdown(false);
        if (this.backend) await this.backend.signOut();
        this.showToast('Logged out successfully');
        this.showLanding(true);
      });
    }

    // Note: Global outside-click dismiss for dropdowns is managed centrally in initDashboard()

    // In-App Modal controls
    const closeAuthBtn = document.getElementById('closeAuthModalBtn');
    if (closeAuthBtn) closeAuthBtn.addEventListener('click', () => this.closeAuthModal());
    if (this.authModal) {
      this.authModal.addEventListener('click', (e) => {
        if (e.target === this.authModal) this.closeAuthModal();
      });
    }

    const authModalSwitchBtn = document.getElementById('authModalSwitchBtn');
    if (authModalSwitchBtn) {
      authModalSwitchBtn.addEventListener('click', () => {
        this.setAuthMode(this.authMode === 'login' ? 'signup' : 'login', 'modal');
      });
    }

    // Modal Form Inputs & Submit
    this.bindAuthForm('modal');
    this.bindAuthForm('standalone');

    // Standalone View controls
    const authStandaloneBackBtn = document.getElementById('authStandaloneBackBtn');
    if (authStandaloneBackBtn) {
      authStandaloneBackBtn.addEventListener('click', () => this.closeAuthStandalone());
    }

    const authStandaloneSwitchBtn = document.getElementById('authStandaloneSwitchBtn');
    if (authStandaloneSwitchBtn) {
      authStandaloneSwitchBtn.addEventListener('click', () => {
        this.setAuthMode(this.authMode === 'login' ? 'signup' : 'login', 'standalone');
      });
    }

    // Check URL parameters for standalone auth
    const urlParams = new URLSearchParams(window.location.search);
    const viewParam = urlParams.get('view');
    if (viewParam === 'login' || viewParam === 'signup' || window.location.hash === '#login' || window.location.hash === '#signup') {
      this.openAuthStandalone(viewParam === 'signup' || window.location.hash === '#signup' ? 'signup' : 'login');
    }
  }

  updateAuthUI(user) {
    const isAuthed = this.backend && this.backend.isAuthenticated();
    if (this.topbarLoginBtn) {
      this.topbarLoginBtn.style.display = 'none';
    }
    if (this.topbarSignupBtn) {
      this.topbarSignupBtn.style.display = isAuthed ? 'none' : 'inline-flex';
    }
    if (this.topbarAvatarImg) {
      this.topbarAvatarImg.src = isAuthed && user && user.avatar ? user.avatar : 'https://padlet.net/identicons/6461510121x24.png';
      this.topbarAvatarImg.alt = isAuthed && user && user.name ? user.name : 'Guest';
      if (this.guestAvatarAnchor) {
        this.guestAvatarAnchor.title = isAuthed && user && user.name ? user.name : 'Go to sign up page';
      }
    }
    if (this.accountDropdownAvatar && user) {
      this.accountDropdownAvatar.src = user.avatar || 'https://padlet.net/identicons/6461510121x24.png';
    }
    if (this.accountDropdownName) {
      this.accountDropdownName.textContent = (isAuthed && user?.name) ? user.name : 'Guest';
    }
    if (this.accountDropdownEmail) {
      this.accountDropdownEmail.textContent = (isAuthed && user?.email) ? user.email : 'Not signed in';
    }
    this.syncBoardPermissionUI();
  }

  toggleUserAccountDropdown(anchor = 'right', force) {
    if (!this.userAccountDropdown) return;
    if (this.notificationsDropdown) this.notificationsDropdown.hidden = true;

    const isCurrentlyOpen = !this.userAccountDropdown.hidden;
    const currentAnchor = this.userAccountDropdown.getAttribute('data-anchor');

    let shouldShow;
    if (typeof force === 'boolean') {
      shouldShow = force;
    } else if (isCurrentlyOpen && currentAnchor === anchor) {
      shouldShow = false;
    } else {
      shouldShow = true;
    }

    if (shouldShow) {
      if (anchor === 'left') {
        this.userAccountDropdown.style.left = '12px';
        this.userAccountDropdown.style.right = 'auto';
        this.userAccountDropdown.style.top = '72px';
      } else {
        this.userAccountDropdown.style.left = 'auto';
        this.userAccountDropdown.style.right = '16px';
        this.userAccountDropdown.style.top = '54px';
      }
      this.userAccountDropdown.setAttribute('data-anchor', anchor);
      this.userAccountDropdown.hidden = false;
    } else {
      this.userAccountDropdown.hidden = true;
    }
  }

  clearEmailVerificationCard(target = 'modal') {
    const cardId = target === 'modal' ? 'authModalCard' : 'authStandaloneCard';
    const card = document.getElementById(cardId);
    if (!card) return;
    card.querySelectorAll('.auth-verify-card').forEach(el => el.remove());
    card.querySelectorAll('[data-auth-hidden="true"]').forEach(el => {
      el.style.display = '';
      el.removeAttribute('data-auth-hidden');
    });
  }

  showEmailVerificationCard(target = 'modal', email = '') {
    const cardId = target === 'modal' ? 'authModalCard' : 'authStandaloneCard';
    const card = document.getElementById(cardId);
    if (!card) return;

    this.clearEmailVerificationCard(target);
    Array.from(card.children).forEach(child => {
      child.setAttribute('data-auth-hidden', 'true');
      child.style.display = 'none';
    });

    const verifyCard = document.createElement('div');
    verifyCard.className = 'auth-verify-card';
    verifyCard.innerHTML = `
      <div class="auth-verify-icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
      </div>
      <h2 class="auth-verify-title">Check your inbox</h2>
      <p class="auth-verify-desc">
        We sent a verification link to <strong>${this.escapeHtml(email)}</strong>.<br>
        Click the link in that email to verify your account, then log in.
      </p>
      <div class="auth-verify-actions">
        <button type="button" class="auth-verify-btn-primary" id="${cardId}BackToLoginBtn">Back to Log in</button>
        <button type="button" class="auth-verify-btn-secondary" id="${cardId}ResendBtn">Resend verification email</button>
      </div>
    `;

    card.appendChild(verifyCard);

    const backBtn = verifyCard.querySelector(`#${cardId}BackToLoginBtn`);
    backBtn?.addEventListener('click', () => {
      this.setAuthMode('login', target);
    });

    const resendBtn = verifyCard.querySelector(`#${cardId}ResendBtn`);
    resendBtn?.addEventListener('click', async () => {
      if (!this.backend?.resendVerificationEmail) return;
      resendBtn.disabled = true;
      resendBtn.textContent = 'Sending...';
      const res = await this.backend.resendVerificationEmail(email);
      if (res.success) {
        resendBtn.textContent = 'Verification email resent ✓';
        this.showToast(`Verification email resent to ${email}`);
      } else {
        resendBtn.disabled = false;
        resendBtn.textContent = 'Resend verification email';
        this.showToast(res.error || 'Failed to resend email');
      }
    });
  }

  setAuthMode(mode, target = 'modal') {
    this.clearEmailVerificationCard(target);
    this.authMode = mode;
    const isLogin = mode === 'login';
    const prefix = target === 'modal' ? 'authModal' : 'authStandalone';

    const switchText = document.getElementById(`${prefix}SwitchText`);
    const switchBtn = document.getElementById(`${prefix}SwitchBtn`);
    const heading = document.getElementById(`${prefix}Heading`);
    const subtitle = document.getElementById(`${prefix}Subtitle`);
    const googleLabel = document.getElementById(target === 'modal' ? 'ssoGoogleModalLabel' : 'ssoGoogleStandaloneLabel');
    const msLabel = document.getElementById(target === 'modal' ? 'ssoMsModalLabel' : 'ssoMsStandaloneLabel');
    const appleLabel = document.getElementById(target === 'modal' ? 'ssoAppleModalLabel' : 'ssoAppleStandaloneLabel');
    const dividerCaption = document.getElementById(`${prefix}DividerCaption`);
    const nameGroup = document.getElementById(`${prefix}NameGroup`);
    const termsNotice = document.getElementById(`${prefix}TermsNotice`);
    const workspaceNotice = document.getElementById(`${prefix}WorkspaceNotice`);
    const passwordGroup = document.getElementById(`${prefix}PasswordGroup`);
    const submitBtn = document.getElementById(`${prefix}SubmitBtn`);
    const errorBadge = document.getElementById(`${prefix}ErrorBadge`);

    if (switchText) switchText.textContent = isLogin ? 'Not a member?' : 'Already a member?';
    if (switchBtn) switchBtn.textContent = isLogin ? 'Sign up' : 'Log in';
    if (heading) heading.textContent = isLogin ? 'Log in' : 'Sign up';
    if (subtitle) subtitle.textContent = isLogin ? 'Welcome back to where you belong' : 'You belong here';
    if (googleLabel) googleLabel.textContent = isLogin ? 'Log in with Google' : 'Sign up with Google';
    if (msLabel) msLabel.textContent = isLogin ? 'Log in with Microsoft' : 'Sign up with Microsoft';
    if (appleLabel) appleLabel.textContent = isLogin ? 'Log in with Apple' : 'Sign up with Apple';
    if (dividerCaption) dividerCaption.textContent = isLogin ? 'Or, log in with email/username' : 'Or, sign up with email';
    if (nameGroup) nameGroup.style.display = isLogin ? 'none' : 'flex';
    if (termsNotice) termsNotice.style.display = isLogin ? 'none' : 'block';
    if (workspaceNotice) workspaceNotice.style.display = isLogin ? 'block' : 'none';
    if (errorBadge) errorBadge.style.display = 'none';

    // Reset password group on mode switch
    if (passwordGroup) passwordGroup.style.display = 'none';
    if (submitBtn) {
      submitBtn.textContent = 'Continue';
    }
  }

  openAuthModal(mode = 'login') {
    if (!this.authModal) return;
    this.setAuthMode(mode, 'modal');
    this.authModal.hidden = false;
    const emailInput = document.getElementById('authModalEmailInput');
    if (emailInput) {
      emailInput.focus();
    }
  }

  closeAuthModal() {
    if (!this.authModal) return;
    this.authModal.hidden = true;
  }

  openAuthStandalone(mode = 'login') {
    if (!this.authStandaloneView) return;
    if (this.landingView) this.landingView.hidden = true;
    if (this.dashboardView) this.dashboardView.hidden = true;
    if (this.surfaceTopbar) this.surfaceTopbar.style.display = 'none';
    if (this.surfaceHeaderBlock) this.surfaceHeaderBlock.style.display = 'none';
    if (this.boardContainer) this.boardContainer.style.display = 'none';
    if (this.floatingPostContainer) this.floatingPostContainer.style.display = 'none';
    const bannerZoneAuth = document.getElementById('boardBlocksBannerZone');
    if (bannerZoneAuth) bannerZoneAuth.hidden = true;
    this.setAuthMode(mode, 'standalone');
    this.authStandaloneView.hidden = false;
    const emailInput = document.getElementById('authStandaloneEmailInput');
    if (emailInput) {
      emailInput.focus();
    }
  }

  closeAuthStandalone() {
    if (!this.authStandaloneView) return;
    this.authStandaloneView.hidden = true;
    const url = new URL(window.location);
    url.searchParams.delete('view');
    window.history.pushState({}, '', url.pathname + (url.search ? url.search : ''));
  }

  bindAuthForm(target) {
    const prefix = target === 'modal' ? 'authModal' : 'authStandalone';
    const emailInput = document.getElementById(`${prefix}EmailInput`);
    const emailGroup = document.getElementById(`${prefix}EmailGroup`);
    const passwordInput = document.getElementById(`${prefix}PasswordInput`);
    const passwordGroup = document.getElementById(`${prefix}PasswordGroup`);
    const nameInput = document.getElementById(`${prefix}NameInput`);
    const submitBtn = document.getElementById(`${prefix}SubmitBtn`);
    const errorBadge = document.getElementById(`${prefix}ErrorBadge`);
    const togglePwBtn = document.getElementById(`${prefix}TogglePwBtn`);
    const googleBtn = document.getElementById(target === 'modal' ? 'ssoGoogleModalBtn' : 'ssoGoogleStandaloneBtn');
    const msBtn = document.getElementById(target === 'modal' ? 'ssoMsModalBtn' : 'ssoMsStandaloneBtn');
    const appleBtn = document.getElementById(target === 'modal' ? 'ssoAppleModalBtn' : 'ssoAppleStandaloneBtn');

    if (!emailInput || !submitBtn) return;

    // Enable/disable submit button on input
    emailInput.addEventListener('input', () => {
      const val = emailInput.value.trim();
      submitBtn.disabled = !val;
      if (emailGroup) emailGroup.classList.remove('has-error');
      if (errorBadge) errorBadge.style.display = 'none';
    });

    // Password visibility toggle
    if (togglePwBtn && passwordInput) {
      togglePwBtn.addEventListener('click', () => {
        const isPw = passwordInput.type === 'password';
        passwordInput.type = isPw ? 'text' : 'password';
      });
    }

    // SSO Buttons handler
    // SSO Buttons handler (Under construction until OAuth providers are enabled in Supabase)
    const handleSso = (provider) => {
      const demoEmail = `${provider.toLowerCase()}user@gmail.com`;
      this.handleAuthSubmission(demoEmail, 'demo123456', `${provider} User`, target);
      this.showToast(`${provider} sign-in is under construction 🚧`);
    };

    if (googleBtn) googleBtn.addEventListener('click', () => handleSso('Google'));
    if (msBtn) msBtn.addEventListener('click', () => handleSso('Microsoft'));
    if (appleBtn) appleBtn.addEventListener('click', () => handleSso('Apple'));

    // Form submission
    const handleContinue = () => {
      const email = emailInput.value.trim();
      if (!email || !email.includes('@')) {
        if (emailGroup) emailGroup.classList.add('has-error');
        if (errorBadge) {
          errorBadge.textContent = 'Invalid email';
          errorBadge.style.display = 'block';
        }
        return;
      }

      // If password field is still hidden, reveal it!
      if (passwordGroup && passwordGroup.style.display === 'none') {
        passwordGroup.style.display = 'flex';
        passwordInput.focus();
        submitBtn.textContent = this.authMode === 'login' ? 'Log in' : 'Create account';
        return;
      }

      const password = passwordInput ? passwordInput.value : '';
      if (!password || password.length < 6) {
        if (passwordGroup) passwordGroup.classList.add('has-error');
        if (errorBadge) {
          errorBadge.textContent = 'Password must be 6+ characters';
          errorBadge.style.display = 'block';
        }
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      this.handleAuthSubmission(email, password, name, target);
    };

    submitBtn.addEventListener('click', handleContinue);

    emailInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleContinue();
      }
    });

    if (passwordInput) {
      passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleContinue();
        }
      });
    }
  }

  async handleAuthSubmission(email, password, fullName, target) {
    const prefix = target === 'modal' ? 'authModal' : 'authStandalone';
    const emailGroup = document.getElementById(`${prefix}EmailGroup`);
    const errorBadge = document.getElementById(`${prefix}ErrorBadge`);
    const submitBtn = document.getElementById(`${prefix}SubmitBtn`);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Connecting...';
    }

    try {
      let result;
      if (this.authMode === 'login') {
        result = await this.backend.signIn(email, password);
      } else {
        result = await this.backend.signUp(email, password, fullName);
      }

      if (!result.success) {
        if (emailGroup) emailGroup.classList.add('has-error');
        if (errorBadge) {
          errorBadge.textContent = result.error || 'User not found';
          errorBadge.style.display = 'block';
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = this.authMode === 'login' ? 'Log in' : 'Create account';
        }
        return;
      }

      if (result.needsEmailConfirmation) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Create account';
        }
        this.showEmailVerificationCard(target, email);
        this.showToast(`Verification email sent to ${email}`);
        return;
      }

      // Success!
      const displayName = this.backend?.currentUser?.name || fullName || email.split('@')[0];
      this.showToast(`Welcome back, ${displayName}!`);
      if (target === 'modal') {
        this.closeAuthModal();
      } else {
        this.closeAuthStandalone();
        this.showDashboard('recents');
      }
    } catch (err) {
      if (emailGroup) emailGroup.classList.add('has-error');
      if (errorBadge) {
        errorBadge.textContent = err.message || 'Error authenticating';
        errorBadge.style.display = 'block';
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = this.authMode === 'login' ? 'Log in' : 'Create account';
      }
    }
  }

  /* ========================================================================
     Padles Dashboard Shell & Navigation System (Phase 3 1:1 Parity)
     ======================================================================== */

  initDashboard() {
    // 1. Sync User Profile in Sidebar & Topbar
    if (this.backend && this.backend.currentUser) {
      this.updateDashboardUser(this.backend.currentUser);
    }
    if (this.backend) {
      this.backend.on('authStateChange', ({ user }) => {
        this.updateDashboardUser(user);
        if (this.dashboardView && !this.dashboardView.hidden) {
          this.renderDashboardBoards();
        }
      });
    }

    // 2. Logo click on board topbar -> Opens Dashboard
    if (this.topbarLogoLink) {
      this.topbarLogoLink.addEventListener('click', (e) => {
        e.preventDefault();
        this.showDashboard('recents');
      });
    }

    // 3. Profile button & Avatar button -> Toggle User Account Dropdown
    if (this.sidebarProfileBtn) {
      this.sidebarProfileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleUserAccountDropdown('left');
      });
    }
    if (this.dashboardAvatarBtn) {
      this.dashboardAvatarBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleUserAccountDropdown('right');
      });
    }

    // 4. Sidebar Nav Items Click
    if (this.sidebarNavItems && this.sidebarNavItems.length) {
      this.sidebarNavItems.forEach(item => {
        item.addEventListener('click', () => {
          const tab = item.getAttribute('data-tab') || 'recents';
          this.setDashboardTab(tab);
        });
      });
    }

    // 5. Search Bar Input
    if (this.dashboardSearchInput) {
      let debounceTimer = null;
      this.dashboardSearchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          this.dashboardSearchQuery = e.target.value.trim();
          this.renderDashboardBoards();
        }, 150);
      });
    }

    // Keyboard shortcut "/" to focus search
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        if (this.dashboardView && !this.dashboardView.hidden) {
          e.preventDefault();
          this.dashboardSearchInput?.focus();
        }
      }
    });

    // 6. Sort Select
    if (this.dashboardSortSelect) {
      this.dashboardSortSelect.addEventListener('change', (e) => {
        this.dashboardSort = e.target.value;
        this.renderDashboardBoards();
      });
    }

    // 7. Make a padlet buttons -> Opens Authentic Creation Modal
    if (this.sidebarMakePadletBtn) {
      this.sidebarMakePadletBtn.addEventListener('click', () => this.openMakePadletModal());
    }
    if (this.dashboardEmptyMakeBtn) {
      this.dashboardEmptyMakeBtn.addEventListener('click', () => this.openMakePadletModal());
    }

    // Modal format choice cards selection
    if (this.formatChoiceCards) {
      this.formatChoiceCards.forEach(card => {
        card.addEventListener('click', () => {
          this.formatChoiceCards.forEach(c => c.classList.remove('selected'));
          card.classList.add('selected');
          this.selectedCreationFormat = card.getAttribute('data-format') || 'shelf';
        });
      });
    }

    // Modal wallpaper swatches selection
    if (this.wallpaperSwatchBtns) {
      this.wallpaperSwatchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          this.wallpaperSwatchBtns.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          this.selectedCreationWallpaper = btn.getAttribute('data-wallpaper') || 'aurora';
        });
      });
    }

    // Modal Close & Cancel
    if (this.closeMakePadletModalBtn) {
      this.closeMakePadletModalBtn.addEventListener('click', () => this.closeMakePadletModal());
    }
    if (this.cancelMakePadletBtn) {
      this.cancelMakePadletBtn.addEventListener('click', () => this.closeMakePadletModal());
    }
    if (this.makePadletModal) {
      this.makePadletModal.addEventListener('click', (e) => {
        if (e.target === this.makePadletModal) this.closeMakePadletModal();
      });
    }

    // Modal Submit Creation
    if (this.submitMakePadletBtn) {
      this.submitMakePadletBtn.addEventListener('click', async () => {
        const title = this.makePadletTitleInput?.value.trim() || 'My Brilliant Padles';
        const newBoard = await this.backend.createBoard({
          title,
          format: this.selectedCreationFormat || 'shelf',
          wallpaper: this.selectedCreationWallpaper || 'aurora'
        });
        this.closeMakePadletModal();
        this.openBoard(newBoard.id);
        this.showToast(`Created "${newBoard.title}"!`);
      });
    }

    // 8. Join & Gallery buttons
    if (this.dashboardJoinBtn) {
      this.dashboardJoinBtn.addEventListener('click', () => {
        this.openJoinModal();
      });
    }

    if (this.cancelJoinPadletBtn) {
      this.cancelJoinPadletBtn.addEventListener('click', () => {
        this.closeJoinModal();
      });
    }

    if (this.joinPadletInput) {
      this.joinPadletInput.addEventListener('input', () => {
        const hasVal = !!this.joinPadletInput.value.trim();
        if (this.submitJoinPadletBtn) {
          this.submitJoinPadletBtn.disabled = !hasVal;
          this.submitJoinPadletBtn.classList.toggle('active', hasVal);
        }
      });
      this.joinPadletInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && this.joinPadletInput.value.trim()) {
          this.submitJoinPadletBtn?.click();
        } else if (e.key === 'Escape') {
          this.closeJoinModal();
        }
      });
    }

    if (this.submitJoinPadletBtn) {
      this.submitJoinPadletBtn.addEventListener('click', () => {
        const val = this.joinPadletInput?.value.trim();
        if (!val) return;
        this.closeJoinModal();
        this.showToast('Joining padles...');
        this.openBoard('board-default-physics');
      });
    }
    if (this.dashboardGalleryBtn) {
      this.dashboardGalleryBtn.addEventListener('click', () => {
        this.setDashboardTab('shared');
      });
    }

    // Notifications Dropdown Toggle
    if (this.dashboardBellBtn) {
      this.dashboardBellBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleNotificationsDropdown();
      });
    }

    if (this.markAllReadBtn) {
      this.markAllReadBtn.addEventListener('click', () => {
        this.markAllNotificationsRead();
      });
    }

    // New Folder Modal triggers
    if (this.sidebarNewFolderBtn) {
      this.sidebarNewFolderBtn.addEventListener('click', () => {
        this.openNewFolderModal();
      });
    }

    if (this.cancelNewFolderBtn) {
      this.cancelNewFolderBtn.addEventListener('click', () => {
        this.closeNewFolderModal();
      });
    }

    if (this.newFolderInput) {
      this.newFolderInput.addEventListener('input', () => {
        const hasVal = !!this.newFolderInput.value.trim();
        if (this.submitNewFolderBtn) {
          this.submitNewFolderBtn.disabled = !hasVal;
          this.submitNewFolderBtn.classList.toggle('active', hasVal);
        }
      });
      this.newFolderInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && this.newFolderInput.value.trim()) {
          this.submitNewFolderBtn?.click();
        } else if (e.key === 'Escape') {
          this.closeNewFolderModal();
        }
      });
    }

    if (this.submitNewFolderBtn) {
      this.submitNewFolderBtn.addEventListener('click', () => {
        const val = this.newFolderInput?.value.trim();
        if (!val) return;
        this.createDashboardFolder(val);
        this.closeNewFolderModal();
      });
    }

    // Backdrop click dismiss for modals
    if (this.joinPadletModal) {
      this.joinPadletModal.addEventListener('click', (e) => {
        if (e.target === this.joinPadletModal) this.closeJoinModal();
      });
    }
    if (this.newFolderModal) {
      this.newFolderModal.addEventListener('click', (e) => {
        if (e.target === this.newFolderModal) this.closeNewFolderModal();
      });
    }

    // Global click listener for closing floating dropdowns
    document.addEventListener('click', (e) => {
      if (this.notificationsDropdown && !this.notificationsDropdown.hidden) {
        if (!this.notificationsDropdown.contains(e.target) && !e.target.closest('#dashboardBellBtn')) {
          this.notificationsDropdown.hidden = true;
        }
      }
      if (this.userAccountDropdown && !this.userAccountDropdown.hidden) {
        if (!this.userAccountDropdown.contains(e.target) &&
          !e.target.closest('#sidebarProfileBtn') &&
          !e.target.closest('#dashboardAvatarBtn') &&
          !e.target.closest('#guest-id-card-avatar-anchor')) {
          this.userAccountDropdown.hidden = true;
        }
      }
    });

    this.renderDashboardFolders();
  }

  renderDashboardFolders() {
    if (!this.sidebarFoldersList) return;
    try {
      let folders = JSON.parse(localStorage.getItem('padles_folders') || '[]');
      if (!Array.isArray(folders) || folders.length === 0) {
        folders = ['Physics Lab', 'Project Blueprints', 'Travel', 'Personal'];
        localStorage.setItem('padles_folders', JSON.stringify(folders));
      }
      this.sidebarFoldersList.innerHTML = folders.map(f => `
        <div class="sidebar-folder-item ${this.currentFolder === f ? 'active' : ''}" data-folder="${encodeURIComponent(f)}">
          <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor"><path d="M4 6.667C4 5.193 5.193 4 6.667 4h6.666a2.667 2.667 0 0 1 1.886.781l2.552 2.552h7.562C26.807 7.333 28 8.526 28 10v15.333C28 26.807 26.807 28 25.333 28H6.667C5.193 28 4 26.807 4 25.333z"/></svg>
          <span style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${this.escapeHtml(f)}</span>
          <button type="button" class="folder-delete-btn" data-delete-folder="${encodeURIComponent(f)}" title="Delete folder">✕</button>
        </div>
      `).join('');

      // Wire folder click to filter boards
      this.sidebarFoldersList.querySelectorAll('.sidebar-folder-item').forEach(el => {
        el.addEventListener('click', (e) => {
          if (e.target.closest('.folder-delete-btn')) return;
          const folderName = decodeURIComponent(el.getAttribute('data-folder'));
          this.selectFolder(folderName);
        });
      });

      // Wire delete folder button
      this.sidebarFoldersList.querySelectorAll('.folder-delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const folderName = decodeURIComponent(btn.getAttribute('data-delete-folder'));
          if (confirm(`Delete folder "${folderName}"?`)) {
            this.deleteDashboardFolder(folderName);
          }
        });
      });
    } catch {
      this.sidebarFoldersList.innerHTML = '<div class="sidebar-folder-empty">No folders yet</div>';
    }
  }

  selectFolder(folderName) {
    this.currentFolder = folderName;
    if (this.sidebarNavItems) {
      this.sidebarNavItems.forEach(i => i.classList.remove('active'));
    }
    if (this.sidebarFoldersList) {
      this.sidebarFoldersList.querySelectorAll('.sidebar-folder-item').forEach(el => {
        const f = decodeURIComponent(el.getAttribute('data-folder'));
        el.classList.toggle('active', f === folderName);
      });
    }
    if (this.dashboardTabTitle) {
      this.dashboardTabTitle.textContent = '📁 ' + folderName;
    }
    this.renderDashboardBoards();
  }

  deleteDashboardFolder(folderName) {
    try {
      let folders = JSON.parse(localStorage.getItem('padles_folders') || '[]');
      folders = folders.filter(f => f !== folderName);
      localStorage.setItem('padles_folders', JSON.stringify(folders));
      if (this.currentFolder === folderName) {
        this.setDashboardTab('recents');
      } else {
        this.renderDashboardFolders();
      }
      this.showToast(`Folder "${folderName}" deleted`);
    } catch (e) {
      console.error(e);
    }
  }

  createDashboardFolder(name) {
    try {
      const folders = JSON.parse(localStorage.getItem('padles_folders') || '[]');
      if (!folders.includes(name)) {
        folders.push(name);
        localStorage.setItem('padles_folders', JSON.stringify(folders));
        this.showToast(`Folder "${name}" created`);
        this.renderDashboardFolders();
        this.selectFolder(name);
      } else {
        this.showToast(`Folder "${name}" already exists`);
      }
    } catch (e) {
      console.error('Error creating folder:', e);
    }
  }

  openNewFolderModal() {
    if (!this.newFolderModal) return;
    this.newFolderModal.hidden = false;
    if (this.newFolderInput) {
      this.newFolderInput.value = '';
      setTimeout(() => this.newFolderInput.focus(), 80);
    }
    if (this.submitNewFolderBtn) {
      this.submitNewFolderBtn.disabled = true;
      this.submitNewFolderBtn.classList.remove('active');
    }
  }

  closeNewFolderModal() {
    if (this.newFolderModal) this.newFolderModal.hidden = true;
  }

  toggleNotificationsDropdown(force) {
    if (!this.notificationsDropdown) return;
    const shouldShow = typeof force === 'boolean' ? force : this.notificationsDropdown.hidden;
    this.notificationsDropdown.hidden = !shouldShow;
    if (shouldShow && this.userAccountDropdown) {
      this.userAccountDropdown.hidden = true;
    }
  }

  markAllNotificationsRead() {
    if (this.notificationsList) {
      this.notificationsList.querySelectorAll('.notification-item.unread').forEach(item => {
        item.classList.remove('unread');
      });
    }
    this.showToast('All notifications marked as read');
  }

  openJoinModal() {
    if (!this.joinPadletModal) return;
    this.joinPadletModal.hidden = false;
    if (this.joinPadletInput) {
      this.joinPadletInput.value = '';
      setTimeout(() => this.joinPadletInput.focus(), 80);
    }
    if (this.submitJoinPadletBtn) {
      this.submitJoinPadletBtn.disabled = true;
      this.submitJoinPadletBtn.classList.remove('active');
    }
  }

  closeJoinModal() {
    if (this.joinPadletModal) {
      this.joinPadletModal.hidden = true;
    }
  }

  openMakePadletModal() {
    if (!this.requireAuth('create a Padles board')) return;
    if (!this.makePadletModal) return;
    this.makePadletModal.hidden = false;
    this.selectedCreationFormat = 'shelf';
    this.selectedCreationWallpaper = 'aurora';

    if (this.formatChoiceCards) {
      this.formatChoiceCards.forEach(c => {
        c.classList.toggle('selected', c.getAttribute('data-format') === 'shelf');
      });
    }
    if (this.wallpaperSwatchBtns) {
      this.wallpaperSwatchBtns.forEach(b => {
        b.classList.toggle('selected', b.getAttribute('data-wallpaper') === 'aurora');
      });
    }
    if (this.makePadletTitleInput) {
      this.makePadletTitleInput.value = 'My Brilliant Padles';
      setTimeout(() => {
        this.makePadletTitleInput.focus();
        this.makePadletTitleInput.select();
      }, 50);
    }
  }

  closeMakePadletModal() {
    if (this.makePadletModal) this.makePadletModal.hidden = true;
  }

  getInitialBoardState(boardId) {
    return {
      board: {
        id: boardId,
        title: 'Untitled Board',
        description: '',
        wallpaper: 'aurora'
      },
      sections: [
        { id: `sec-${Date.now()}`, title: 'Section 1', cards: [] }
      ],
      drafts: [],
      customFields: []
    };
  }

  updateDashboardUser(user) {
    if (!user) return;
    if (this.sidebarAvatarImg) this.sidebarAvatarImg.src = user.avatar || 'https://padlet.net/identicons/6461510121x24.png';
    if (this.dashboardAvatarImg) this.dashboardAvatarImg.src = user.avatar || 'https://padlet.net/identicons/6461510121x24.png';
    if (this.sidebarUserName) this.sidebarUserName.textContent = user.name || 'Salman Madani';
    if (this.sidebarUserName) this.sidebarUserName.textContent = (user.name && !user.isGuest) ? user.name : 'Guest';
  }

  resetBoardUIState() {
    document.body.classList.remove('is-loading-board');
    this.closeAllPopovers();
    this.activeDraftId = null;
    this.editingCardId = null;
    if (this.postModal) {
      this.postModal.hidden = true;
      this.postModal.classList.remove('is-open');
    }
    if (this.editPostModalOverlay) {
      this.editPostModalOverlay.hidden = true;
    }
    if (this.composerCardWrapper && this.composerCard && !this.composerCardWrapper.contains(this.composerCard)) {
      this.composerCardWrapper.appendChild(this.composerCard);
    }
    if (this.composerCardWrapper) {
      this.composerCardWrapper.hidden = true;
    }
  }

  showDashboard(tab = 'recents', pushHistory = true) {
    if (!this.isUserLoggedIn()) {
      this.openAuthStandalone('login');
      return;
    }
    if (!this.dashboardView) return;
    this.resetBoardUIState();
    if (this.landingView) this.landingView.hidden = true;
    if (this.authStandaloneView) this.authStandaloneView.hidden = true;
    this.dashboardView.hidden = false;
    if (this.surfaceTopbar) this.surfaceTopbar.style.display = 'none';
    if (this.surfaceHeaderBlock) this.surfaceHeaderBlock.style.display = 'none';
    if (this.boardContainer) this.boardContainer.style.display = 'none';
    if (this.floatingPostContainer) this.floatingPostContainer.style.display = 'none';
    const bannerZoneDash = document.getElementById('boardBlocksBannerZone');
    if (bannerZoneDash) bannerZoneDash.hidden = true;

    this.setDashboardTab(tab);
    if (pushHistory) {
      history.pushState({ view: 'dashboard', tab }, '', '/?view=dashboard' + (tab !== 'recents' ? '&tab=' + tab : ''));
    }
    document.title = 'Dashboard — Padles';
  }

  slugifyUrlPart(str, fallback = 'board', maxLen = 48) {
    if (typeof str !== 'string') return fallback;
    const cleaned = str
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, maxLen)
      .replace(/-+$/g, '');
    return cleaned || fallback;
  }

  buildBoardUrl(boardId, title = '', author = '') {
    const rawAuthor = (author || '').split('•')[0].trim()
      || this.backend?.currentUser?.name
      || (this.backend?.currentUser?.email ? this.backend.currentUser.email.split('@')[0] : '')
      || 'padles';
    const username = this.slugifyUrlPart(rawAuthor, 'padles', 28);
    const titleSlug = this.slugifyUrlPart(title, 'board', 48);

    if (boardId === 'board-default-physics') {
      return `/${username}/${titleSlug}-default`;
    }
    if (typeof boardId === 'string' && boardId.startsWith('board_')) {
      const shortId = boardId.slice(6);
      return `/${username}/${titleSlug}-${shortId}`;
    }
    return `/${username}/${titleSlug}-${boardId}`;
  }

  parseBoardIdFromPath(pathname = window.location.pathname) {
    if (!pathname || pathname === '/') return null;
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length !== 2) return null;
    const reserved = new Set(['upload', 'src', 'workers', 'assets', 'supabase']);
    if (reserved.has(segments[0].toLowerCase())) return null;

    const slugPart = segments[1];
    const lastDash = slugPart.lastIndexOf('-');
    const token = lastDash >= 0 ? slugPart.slice(lastDash + 1) : slugPart;
    if (!token) return null;
    if (token === 'default') return 'board-default-physics';
    if (/^(?:user_[a-z0-9_]+|[a-z0-9]{5,12})$/i.test(token)) return `board_${token}`;
    return token;
  }

  renderBoardLoadingSkeleton() {
    document.body.classList.add('is-loading-board');
    if (this.boardTitle) {
      this.boardTitle.textContent = 'Loading';
    }
    if (!this.sectionsTrack) return;

    const cardHeights = [
      [148, 192],
      [196, 134],
      [130, 174]
    ];
    this.sectionsTrack.innerHTML = cardHeights.map(([h1, h2]) => `
      <div class="board-skeleton-column" aria-hidden="true">
        <div class="skeleton-shimmer skeleton-tab"></div>
        <div class="skeleton-shimmer skeleton-add-pill"></div>
        <div class="skeleton-shimmer skeleton-card" style="height: ${h1}px;"></div>
        <div class="skeleton-shimmer skeleton-card" style="height: ${h2}px;"></div>
      </div>
    `).join('');
  }

  async openBoard(boardId, pushHistory = true) {
    this.resetBoardUIState();
    if (this.landingView) this.landingView.hidden = true;
    if (this.dashboardView) this.dashboardView.hidden = true;
    if (this.authStandaloneView) this.authStandaloneView.hidden = true;
    if (this.surfaceTopbar) this.surfaceTopbar.style.display = '';
    if (this.surfaceHeaderBlock) this.surfaceHeaderBlock.style.display = '';
    if (this.boardContainer) this.boardContainer.style.display = '';
    if (this.floatingPostContainer) this.floatingPostContainer.style.display = '';
    if (pushHistory) {
      const initialUrl = this.buildBoardUrl(boardId, '', '');
      history.pushState({ view: 'board', boardId }, '', initialUrl);
    }

    this.currentBoardId = boardId;
    const savedDrafts = this.loadSavedDrafts(boardId);
    this.state = {
      board: { id: boardId, title: 'Loading...', wallpaper: 'aurora' },
      sections: [],
      drafts: savedDrafts,
      customFields: [],
      settings: {}
    };
    this.renderDraftsDock();
    this.renderBoardLoadingSkeleton();

    let loadedFromCloud = false;
    if (this.backend) {
      this.backend.activeBoardId = boardId;
      if (this.backend.isConnected) {
        if (this.backend.recordBoardVisit) this.backend.recordBoardVisit(boardId);
        if (this.backend.subscribeToRealtime) this.backend.subscribeToRealtime(boardId);
        loadedFromCloud = await this.syncFromCloud(boardId);
      } else {
        this.showToast('Supabase backend not connected.');
      }
    }

    document.body.classList.remove('is-loading-board');

    if (!loadedFromCloud) {
      const fallbackState = this.getInitialBoardState(boardId);
      fallbackState.drafts = savedDrafts;
      this.state = fallbackState;
      this.renderBoard();
    }

    // Apply persisted board settings (wallpaper, wallpaperMode, scheme, font, layout, etc.)
    this.applyLoadedSettings();

    // Update Title & clean Padlet-style URL
    const finalTitle = this.state.board?.title || this.state.title || 'Board';
    const finalAuthor = this.state.boardAuthor || this.state.author || '';
    if (this.boardTitle) {
      this.boardTitle.textContent = finalTitle;
    }
    document.title = `${finalTitle} — Padles`;
    const prettyUrl = this.buildBoardUrl(boardId, finalTitle, finalAuthor);
    history.replaceState({ view: 'board', boardId }, '', prettyUrl);
    this.showToast(`Loaded "${finalTitle}"`);
  }

  setDashboardTab(tab) {
    this.dashboardTab = tab;
    this.currentFolder = null;
    if (this.sidebarFoldersList) {
      this.sidebarFoldersList.querySelectorAll('.sidebar-folder-item').forEach(el => {
        el.classList.remove('active');
      });
    }

    if (this.sidebarNavItems) {
      this.sidebarNavItems.forEach(item => {
        if (item.getAttribute('data-tab') === tab) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }

    const titles = {
      recents: 'Recents',
      bookmarks: 'Bookmarks',
      shared: 'Shared with me',
      trash: 'Trash'
    };
    if (this.dashboardTabTitle) {
      this.dashboardTabTitle.textContent = titles[tab] || 'Recents';
    }

    this.renderDashboardBoards();
  }

  async renderDashboardBoards() {
    if (!this.dashboardBoardsGrid) return;
    let boards = await this.backend.listBoards(this.dashboardTab, this.dashboardSearchQuery);

    if (this.currentFolder) {
      boards = boards.filter(b => b.folder === this.currentFolder);
    }

    if (this.dashboardSort === 'title_az') {
      boards.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    } else if (this.dashboardSort === 'last_modified') {
      boards.sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));
    } else {
      boards.sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));
    }

    if (boards.length === 0) {
      this.dashboardBoardsGrid.innerHTML = '';
      if (this.dashboardEmptyState) {
        this.dashboardEmptyState.style.display = 'flex';
        const emptyData = {
          recents: { title: 'No padles found', desc: 'Create your first padles or join an existing one to get started.' },
          bookmarks: { title: 'No bookmarks yet', desc: 'Star padles to quickly access your favorite boards here.' },
          shared: { title: 'Nothing shared with you', desc: 'Boards shared with you by other padlers will appear here.' },
          trash: { title: 'Trash is empty', desc: 'Deleted padles will appear here before being permanently removed.' }
        };
        const activeEmpty = this.currentFolder
          ? { title: `No padles in "${this.currentFolder}" yet`, desc: 'Create a padles or move existing boards into this folder.' }
          : (emptyData[this.dashboardTab] || emptyData.recents);
        if (this.dashboardEmptyTitle) this.dashboardEmptyTitle.textContent = activeEmpty.title;
        if (this.dashboardEmptyDesc) this.dashboardEmptyDesc.textContent = activeEmpty.desc;
      }
      return;
    }

    if (this.dashboardEmptyState) this.dashboardEmptyState.style.display = 'none';

    this.dashboardBoardsGrid.innerHTML = boards.map(b => {
      const thumbUrl = b.thumbnail_url || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80';
      const timeAgo = this.formatTimeAgo(b.updated_at);
      return `
        <div class="wall-card-button" data-board-id="${b.id}" tabindex="0" role="button" aria-label="${this.escapeHtml(b.title)}">
          <div class="wall-card-thumbnail-wrap">
            <img class="wall-card-thumbnail-img" src="${thumbUrl}" alt="${this.escapeHtml(b.title)}" loading="lazy" />
            <div class="wall-card-thumbnail-gradient"></div>
            ${b.is_bookmarked ? `
              <div class="wall-card-bookmark-badge" title="Bookmarked">
                <svg viewBox="0 0 32 32" width="14" height="14" fill="currentColor">
                  <path d="M7.333 4C6.23 4 5.333 4.897 5.333 6v22.667a1.333 1.333 0 0 0 2.06 1.116L16 23.774l8.607 6.009a1.333 1.333 0 0 0 2.06-1.116V6c0-1.103-.897-2-2-2z"/>
                </svg>
              </div>
            ` : ''}
            <button type="button" class="wall-card-menu-btn" data-board-id="${b.id}" title="Board options" aria-label="Board options">
              <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor">
                <circle cx="7" cy="16" r="3"/><circle cx="16" cy="16" r="3"/><circle cx="25" cy="16" r="3"/>
              </svg>
            </button>
          </div>
          <div class="wall-card-info">
            <h3 class="wall-card-title">${this.escapeHtml(b.title)}</h3>
            <div class="wall-card-meta">
              <span>${this.escapeHtml(b.author || 'Salman Madani')}</span>
              <span>${this.escapeHtml(b.author || 'Anonymous')}</span>
              <span class="wall-card-meta-dot">•</span>
              <time>${timeAgo}</time>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach Click Handlers to Cards
    const cardEls = this.dashboardBoardsGrid.querySelectorAll('.wall-card-button');
    cardEls.forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.wall-card-menu-btn')) return;
        const boardId = card.getAttribute('data-board-id');
        if (boardId) this.openBoard(boardId);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const boardId = card.getAttribute('data-board-id');
          if (boardId) this.openBoard(boardId);
        }
      });
    });

    // Attach Click Handlers to Menu Buttons
    const menuBtns = this.dashboardBoardsGrid.querySelectorAll('.wall-card-menu-btn');
    menuBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const boardId = btn.getAttribute('data-board-id');
        const board = boards.find(b => b.id === boardId);
        if (board) {
          const rect = btn.getBoundingClientRect();
          this.openDashboardCardMenu(board, rect.right, rect.bottom);
        }
      });
    });
  }


  showLanding(pushHistory = true) {
    if (this.dashboardView) this.dashboardView.hidden = true;
    if (this.authStandaloneView) this.authStandaloneView.hidden = true;
    if (this.surfaceTopbar) this.surfaceTopbar.style.display = 'none';
    if (this.surfaceHeaderBlock) this.surfaceHeaderBlock.style.display = 'none';
    if (this.boardContainer) this.boardContainer.style.display = 'none';
    if (this.floatingPostContainer) this.floatingPostContainer.style.display = 'none';
    const bannerZoneLanding = document.getElementById('boardBlocksBannerZone');
    if (bannerZoneLanding) bannerZoneLanding.hidden = true;
    if (this.userAccountDropdown) this.userAccountDropdown.hidden = true;
    if (this.notificationsDropdown) this.notificationsDropdown.hidden = true;

    if (this.landingView) {
      this.landingView.hidden = false;
    }
    if (pushHistory) {
      history.pushState({ view: 'landing' }, '', '?view=landing');
    }
    document.title = 'Padles — Visual Collaboration for Creative Work & Education';
  }

  initLanding() {
    if (this.landingLoginBtn) {
      this.landingLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openAuthStandalone('login');
      });
    }

    if (this.landingSignupBtn) {
      this.landingSignupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openAuthStandalone('signup');
      });
    }

    if (this.landingHeroCtaBtn) {
      this.landingHeroCtaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openAuthStandalone('signup');
      });
    }

    if (this.landingFinalCtaBtn) {
      this.landingFinalCtaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openAuthStandalone('signup');
      });
    }

    if (this.landingDemoBoardBtn) {
      this.landingDemoBoardBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openBoard('board-default-physics');
      });
    }

    if (this.landingMakeBoardBtn) {
      this.landingMakeBoardBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.backend && this.backend.isAuthenticated()) {
          this.showDashboard('recents');
          this.openMakePadletModal();
        } else {
          this.openBoard('board-default-physics');
        }
      });
    }

    if (this.landingExploreBoardsBtn) {
      this.landingExploreBoardsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openBoard('board-default-physics');
      });
    }

    if (this.landingMakeSandboxBtn) {
      this.landingMakeSandboxBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openBoard('board-default-physics');
        setTimeout(() => this.openDrawModal(), 400);
      });
    }

    if (this.landingExploreSandboxBtn) {
      this.landingExploreSandboxBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openBoard('board-default-physics');
        setTimeout(() => this.openDrawModal(), 400);
      });
    }

    if (this.landingLogoLink) {
      this.landingLogoLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Landing Nav Links
    document.querySelectorAll('.landing-nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#arcade') {
          e.preventDefault();
          this.showToast('Arcade is under construction 🚧');
        } else if (href === '#templates') {
          e.preventDefault();
          this.showToast('Templates are under construction 🚧');
        } else if (href === '#education') {
          e.preventDefault();
          this.showToast('Education page is under construction 🚧');
        }
      });
    });

    // Breadcrumb buttons in Dashboard
    if (this.breadHomeBtn) {
      this.breadHomeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.setDashboardTab('recents');
      });
    }
    if (this.breadGalleryBtn) {
      this.breadGalleryBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.setDashboardTab('shared');
      });
    }
    if (this.breadLearnBtn) {
      this.breadLearnBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.showToast('Padles Guides & Tutorials');
      });
    }
    if (this.breadJoinBtn) {
      this.breadJoinBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.dashboardJoinBtn) this.dashboardJoinBtn.click();
      });
    }
    if (this.breadArcadeBtn) {
      this.breadArcadeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.showToast('Arcade activities coming soon!');
      });
    }
    if (this.dashboardTopMakeBtn) {
      this.dashboardTopMakeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openMakePadletModal();
      });
    }
  }

  initRouter() {
    // 1. Listen for browser back/forward buttons
    window.addEventListener('popstate', (e) => {
      this.handlePopState(e.state);
    });

    // 2. Resolve initial route on page load
    const urlParams = new URLSearchParams(window.location.search);
    const viewParam = urlParams.get('view');
    const boardParam = urlParams.get('board');
    const pathBoardId = this.parseBoardIdFromPath(window.location.pathname);
    const tabParam = urlParams.get('tab') || 'recents';

    if (viewParam === 'landing') {
      this.showLanding(false);
    } else if (viewParam === 'dashboard') {
      this.showDashboard(tabParam, false);
    } else if (viewParam === 'login' || viewParam === 'signup') {
      this.openAuthStandalone(viewParam, false);
    } else if (boardParam || pathBoardId) {
      this.openBoard(boardParam || pathBoardId, false);
    } else {
      // Root / or index.html without search query
      const isAuthed = this.backend && this.backend.isAuthenticated();
      if (isAuthed) {
        this.showDashboard('recents', false);
      } else {
        this.showLanding(false);
      }
    }
  }

  handlePopState(state) {
    const urlParams = new URLSearchParams(window.location.search);
    const viewParam = urlParams.get('view');
    const boardParam = urlParams.get('board');
    const pathBoardId = this.parseBoardIdFromPath(window.location.pathname);
    const tabParam = urlParams.get('tab') || 'recents';

    if (viewParam === 'landing') {
      this.showLanding(false);
    } else if (viewParam === 'dashboard') {
      this.showDashboard(tabParam, false);
    } else if (viewParam === 'login' || viewParam === 'signup') {
      this.openAuthStandalone(viewParam, false);
    } else if (boardParam || pathBoardId) {
      this.openBoard(boardParam || pathBoardId, false);
    } else {
      const isAuthed = this.backend && this.backend.isAuthenticated();
      if (isAuthed) {
        this.showDashboard('recents', false);
      } else {
        this.showLanding(false);
      }
    }
  }

  openDashboardCardMenu(board, x, y) {
    this.closeDashboardCardMenu();

    const isTrash = this.dashboardTab === 'trash' || board.is_trashed;
    const menu = document.createElement('div');
    menu.id = 'dashboardCardMenu';
    menu.className = 'dashboard-card-menu';
    menu.style.left = `${Math.min(x - 180, window.innerWidth - 220)}px`;
    menu.style.top = `${y + 6}px`;

    menu.innerHTML = `
      ${!isTrash ? `
        <button type="button" class="dashboard-card-menu-item" data-action="bookmark">
          <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor"><path d="M7.333 4C6.23 4 5.333 4.897 5.333 6v22.667a1.333 1.333 0 0 0 2.06 1.116L16 23.774l8.607 6.009a1.333 1.333 0 0 0 2.06-1.116V6c0-1.103-.897-2-2-2z"/></svg>
          <span>${board.is_bookmarked ? 'Remove bookmark' : 'Add bookmark'}</span>
        </button>
        <button type="button" class="dashboard-card-menu-item" data-action="copy">
          <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor"><path d="M18.667 4H9.333C7.86 4 6.667 5.193 6.667 6.667v14.666h2.666V6.667h9.334zm4 5.333h-9.334c-1.473 0-2.666 1.194-2.666 2.667V28c0 1.473 1.193 2.667 2.666 2.667h9.334c1.473 0 2.666-1.194 2.666-2.667V12c0-1.473-1.193-2.667-2.666-2.667m0 18.667h-9.334V12h9.334z"/></svg>
          <span>Copy link to padles</span>
        </button>
        <button type="button" class="dashboard-card-menu-item" data-action="slideshow">
          <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor"><path d="M10.143 7.528a1.568 1.568 0 0 0-2.31 1.381v14.183a1.568 1.568 0 0 0 2.31 1.381l13.198-7.092c1.101-.592 1.101-2.17 0-2.762z"/></svg>
          <span>Open slideshow</span>
        </button>
        <button type="button" class="dashboard-card-menu-item" data-action="remove_recent">
          <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor"><path d="M16 2.667C8.648 2.667 2.667 8.648 2.667 16S8.648 29.333 16 29.333 29.333 23.352 29.333 16 23.352 2.667 16 2.667m0 2c2.72 0 5.215.968 7.18 2.576L6.576 23.18C4.968 21.215 4 18.72 4 16c0-6.617 5.383-12 12-12m7.424 4.82L8.244 24.664C10.36 26.744 13.064 28 16 28c6.617 0 12-5.383 12-12 0-2.936-1.256-5.64-3.576-7.18z"/></svg>
          <span>Remove from recents</span>
        </button>
        <button type="button" class="dashboard-card-menu-item danger" data-action="trash">
          <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor"><path d="M12 2.667a1.333 1.333 0 0 0-1.333 1.333V6H4a1.333 1.333 0 0 0 0 2.667h1.439l1.642 18.067A3.333 3.333 0 0 0 10.395 30h11.21a3.333 3.333 0 0 0 3.314-3.266L26.561 8.667H28a1.333 1.333 0 1 0 0-2.667h-6.667V4A1.333 1.333 0 0 0 20 2.667zM8.114 8.667h15.772l-1.616 17.777a.667.667 0 0 1-.675.623h-11.21a.667.667 0 0 1-.675-.623z"/></svg>
          <span>Move to trash</span>
        </button>
      ` : `
        <button type="button" class="dashboard-card-menu-item" data-action="restore">
          <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor"><path d="M16 4a12 12 0 1 0 11.314 8h-2.828A9.333 9.333 0 1 1 16 6.667V12l6.667-6.667L16 0v4z"/></svg>
          <span>Restore padles</span>
        </button>
        <button type="button" class="dashboard-card-menu-item danger" data-action="delete">
          <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor"><path d="M12 2.667a1.333 1.333 0 0 0-1.333 1.333V6H4a1.333 1.333 0 0 0 0 2.667h1.439l1.642 18.067A3.333 3.333 0 0 0 10.395 30h11.21a3.333 3.333 0 0 0 3.314-3.266L26.561 8.667H28a1.333 1.333 0 1 0 0-2.667h-6.667V4A1.333 1.333 0 0 0 20 2.667zM8.114 8.667h15.772l-1.616 17.777a.667.667 0 0 1-.675.623h-11.21a.667.667 0 0 1-.675-.623z"/></svg>
          <span>Delete permanently</span>
        </button>
      `}
    `;

    document.body.appendChild(menu);

    menu.querySelectorAll('.dashboard-card-menu-item').forEach(item => {
      item.addEventListener('click', async (e) => {
        e.stopPropagation();
        const action = item.getAttribute('data-action');
        this.closeDashboardCardMenu();

        if (action === 'bookmark') {
          const isBookmarked = await this.backend.toggleBookmark(board.id);
          this.showToast(isBookmarked ? 'Added to Bookmarks' : 'Removed from Bookmarks');
          this.renderDashboardBoards();
        } else if (action === 'copy') {
          const url = `${window.location.origin}/?board=${board.id}`;
          navigator.clipboard.writeText(url);
          this.showToast('Board link copied to clipboard!');
        } else if (action === 'slideshow') {
          this.openBoard(board.id);
          setTimeout(() => {
            if (this.slideshowModal) this.openSlideshow();
          }, 300);
        } else if (action === 'remove_recent') {
          if (this.backend && this.backend.removeRecent) {
            await this.backend.removeRecent(board.id);
          }
          this.showToast('Removed from recents');
          this.renderDashboardBoards();
        } else if (action === 'trash') {
          await this.backend.trashBoard(board.id);
          this.showToast('Moved padles to trash');
          this.renderDashboardBoards();
        } else if (action === 'restore') {
          await this.backend.restoreBoard(board.id);
          this.showToast('Restored padles');
          this.renderDashboardBoards();
        } else if (action === 'delete') {
          if (!this.requireAuth('delete boards')) return;
          if (confirm(`Permanently delete "${board.title}"? This cannot be undone.`)) {
            if (window.padlesR2 && this.backend && this.backend.loadBoard) {
              try {
                const boardData = await this.backend.loadBoard(board.id);
                const auth = this.getR2AuthContext ? this.getR2AuthContext() : {};
                if (boardData && Array.isArray(boardData.sections) && auth.authToken) {
                  const mediaDeletions = [];
                  boardData.sections.forEach(sec => {
                    (sec.cards || []).forEach(c => {
                      const att = c.attachment;
                      if (att && (att.key || att.url)) {
                        mediaDeletions.push(window.padlesR2.deleteMedia(att.key || att.url, { authToken: auth.authToken }));
                      }
                    });
                  });
                  await Promise.allSettled(mediaDeletions);
                }
              } catch (err) {
                console.warn('[PadlesR2] Board media cleanup warning:', err);
              }
            }
            await this.backend.deleteBoardPermanently(board.id);
            this.showToast('Permanently deleted');
            this.renderDashboardBoards();
          }
        }
      });
    });

    const outsideCloser = (e) => {
      if (!menu.contains(e.target)) {
        this.closeDashboardCardMenu();
        document.removeEventListener('click', outsideCloser);
      }
    };
    setTimeout(() => document.addEventListener('click', outsideCloser), 50);
  }

  closeDashboardCardMenu() {
    const existing = document.getElementById('dashboardCardMenu');
    if (existing) existing.remove();
  }

  formatTimeAgo(dateStr) {
    return formatTimeAgo(dateStr);
  }

  sanitizeRichHtml(rawHtml) {
    if (!rawHtml) return '';
    const template = document.createElement('div');
    template.innerHTML = String(rawHtml);

    const ALLOWED_TAGS = new Set([
      'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'DEL',
      'CODE', 'BR', 'P', 'DIV', 'UL', 'OL', 'LI', 'A'
    ]);
    const DROP_TAGS = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'NOSCRIPT']);

    const cleanNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        return document.createTextNode(node.textContent);
      }
      if (node.nodeType !== Node.ELEMENT_NODE) {
        return null;
      }

      const tag = node.tagName.toUpperCase();
      if (DROP_TAGS.has(tag)) {
        return null;
      }

      if (!ALLOWED_TAGS.has(tag)) {
        const frag = document.createDocumentFragment();
        Array.from(node.childNodes).forEach(child => {
          const cleaned = cleanNode(child);
          if (cleaned) frag.appendChild(cleaned);
        });
        return frag;
      }

      const outTag = tag === 'DIV' ? 'p' : tag.toLowerCase();
      const el = document.createElement(outTag);

      if (tag === 'A') {
        const rawHref = (node.getAttribute('href') || '').trim();
        let safeHref = '';
        try {
          const parsed = new URL(rawHref);
          if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            safeHref = parsed.href;
          }
        } catch {
          safeHref = '';
        }
        if (safeHref) {
          el.setAttribute('href', safeHref);
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        }
      }

      Array.from(node.childNodes).forEach(child => {
        const cleaned = cleanNode(child);
        if (cleaned) el.appendChild(cleaned);
      });

      return el;
    };

    const output = document.createElement('div');
    Array.from(template.childNodes).forEach(child => {
      const cleaned = cleanNode(child);
      if (cleaned) output.appendChild(cleaned);
    });
    return output.innerHTML.trim();
  }

  renderRichText(rawText) {
    if (!rawText) return '';
    const str = String(rawText);
    if (/<\/?(?:p|div|br|ul|ol|li|b|strong|i|em|u|s|strike|del|code|a)\b/i.test(str)) {
      return this.sanitizeRichHtml(str);
    }
    return this.escapeHtml(str).replace(/\r\n?|\n/g, '<br>');
  }

  getComposerBodyHtml() {
    if (!this.bodyInput) return '';
    const hasList = Boolean(this.bodyInput.querySelector('ul, ol'));
    if (!hasList && this.bodyInput.textContent.trim() === '') {
      return '';
    }
    return this.sanitizeRichHtml(this.bodyInput.innerHTML);
  }

  setComposerBodyHtml(content) {
    if (!this.bodyInput) return;
    this.bodyInput.innerHTML = content ? this.renderRichText(content) : '';
  }

  initComposerRichText() {
    const editor = this.bodyInput;
    const toolbar = document.getElementById('composerFormatToolbar');
    if (!editor || !toolbar) return;

    const trackedCommands = ['bold', 'italic', 'strikeThrough', 'insertUnorderedList', 'insertOrderedList'];

    const updateToolbarStates = () => {
      const sel = window.getSelection();
      const isFocusedInside = Boolean(
        sel && sel.rangeCount > 0 && editor.contains(sel.anchorNode)
      ) || document.activeElement === editor;

      toolbar.querySelectorAll('[data-wysiwyg-cmd]').forEach(btn => {
        const cmd = btn.dataset.wysiwygCmd;
        if (!isFocusedInside || !trackedCommands.includes(cmd)) {
          btn.classList.remove('active');
          return;
        }
        try {
          btn.classList.toggle('active', document.queryCommandState(cmd));
        } catch {
          btn.classList.remove('active');
        }
      });
    };

    const insertLinkPrompt = () => {
      editor.focus();
      const sel = window.getSelection();
      let savedRange = null;
      if (sel && sel.rangeCount > 0 && editor.contains(sel.anchorNode)) {
        savedRange = sel.getRangeAt(0).cloneRange();
      }

      const rawUrl = window.prompt('Enter link URL (https://...):', 'https://');
      if (!rawUrl) return;

      let parsedUrl;
      try {
        parsedUrl = new URL(rawUrl.trim());
      } catch {
        this.showToast('Please enter a valid http:// or https:// URL');
        return;
      }
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        this.showToast('Link URL must start with http:// or https://');
        return;
      }

      editor.focus();
      if (savedRange && sel) {
        sel.removeAllRanges();
        sel.addRange(savedRange);
      }

      const selectedText = sel ? sel.toString() : '';
      if (selectedText) {
        document.execCommand('createLink', false, parsedUrl.href);
        editor.querySelectorAll('a').forEach(a => {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
        });
      } else {
        const anchor = document.createElement('a');
        anchor.href = parsedUrl.href;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.textContent = parsedUrl.href;
        if (sel && sel.rangeCount > 0) {
          const range = sel.getRangeAt(0);
          range.deleteContents();
          range.insertNode(anchor);
          range.setStartAfter(anchor);
          range.collapse(true);
          sel.removeAllRanges();
          sel.addRange(range);
        } else {
          editor.appendChild(anchor);
        }
      }

      editor.dispatchEvent(new Event('input', { bubbles: true }));
      updateToolbarStates();
    };

    toolbar.querySelectorAll('[data-wysiwyg-cmd]').forEach(btn => {
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => {
        const cmd = btn.dataset.wysiwygCmd;
        if (!cmd) return;
        if (cmd === 'createLink') {
          insertLinkPrompt();
          return;
        }
        editor.focus();
        document.execCommand(cmd, false, null);
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        updateToolbarStates();
      });
    });

    editor.addEventListener('paste', (e) => {
      e.preventDefault();
      const plainText = e.clipboardData ? e.clipboardData.getData('text/plain') : '';
      document.execCommand('insertText', false, plainText);
    });

    editor.addEventListener('input', () => {
      if (editor.textContent.trim() === '' && editor.innerHTML !== '' && !editor.querySelector('ul, ol')) {
        editor.innerHTML = '';
      }
      updateToolbarStates();
    });

    editor.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        insertLinkPrompt();
      }
    });

    editor.addEventListener('keyup', updateToolbarStates);
    editor.addEventListener('mouseup', updateToolbarStates);
    editor.addEventListener('focus', updateToolbarStates);
    editor.addEventListener('blur', () => {
      setTimeout(updateToolbarStates, 0);
    });
    document.addEventListener('selectionchange', updateToolbarStates);
  }

  /* ========================================================================
     s.id-Inspired Microsite Components (Board-Level & In-Section Blocks)
     ======================================================================== */

  getBoardBlocks() {
    const blocks = this.state?.settings?.boardBlocks;
    return Array.isArray(blocks) ? blocks : [];
  }

  ensureBoardBlocksArray() {
    if (!this.state.settings) this.state.settings = {};
    if (!Array.isArray(this.state.settings.boardBlocks)) {
      this.state.settings.boardBlocks = [];
    }
    return this.state.settings.boardBlocks;
  }

  appendBoardBlocksForSlot(containerEl, afterSectionId, renderedIdsSet = null) {
    if (!containerEl) return;
    const blocks = this.getBoardBlocks();
    blocks.forEach(block => {
      if ((block.afterSectionId || null) === (afterSectionId || null)) {
        if (renderedIdsSet) renderedIdsSet.add(block.id);
        containerEl.appendChild(this.renderBoardMicroBlockElement(block));
      }
    });
  }

  appendOrphanBoardBlocks(containerEl, renderedIdsSet) {
    if (!containerEl || !renderedIdsSet) return;
    const blocks = this.getBoardBlocks();
    blocks.forEach(block => {
      if (!renderedIdsSet.has(block.id)) {
        renderedIdsSet.add(block.id);
        containerEl.appendChild(this.renderBoardMicroBlockElement(block));
      }
    });
  }

  renderBoardBlocksBannerZone() {
    const zone = document.getElementById('boardBlocksBannerZone');
    if (!zone) return;
    zone.innerHTML = '';
    const isBoardVisible = !this.boardContainer || this.boardContainer.style.display !== 'none';
    const blocks = this.getBoardBlocks();
    if (blocks.length === 0 || !isBoardVisible) {
      zone.hidden = true;
      return;
    }

    const sectionOrder = new Map((this.state.sections || []).map((s, idx) => [s.id, idx]));
    const ordered = [...blocks].sort((a, b) => {
      const aOrd = a.afterSectionId && sectionOrder.has(a.afterSectionId) ? sectionOrder.get(a.afterSectionId) + 1 : 0;
      const bOrd = b.afterSectionId && sectionOrder.has(b.afterSectionId) ? sectionOrder.get(b.afterSectionId) + 1 : 0;
      return aOrd - bOrd;
    });

    ordered.forEach(block => {
      zone.appendChild(this.renderBoardMicroBlockElement(block));
    });
    zone.hidden = false;
  }

  renderBoardMicroBlockElement(block) {
    const wrap = document.createElement('div');
    wrap.className = `board-micro-block-wrap micro-type-${block.componentType}`;
    wrap.dataset.boardBlockId = block.id;

    const innerHtml = renderMicroComponentInnerHtml(block.componentType, block.data, { isBoardLevel: true });
    const isOwner = this.isBoardOwner();

    wrap.innerHTML = `
      <div class="board-micro-block-content">${innerHtml}</div>
      ${isOwner ? `
        <div class="board-micro-block-actions" aria-label="Block actions">
          <button type="button" class="board-block-action-btn" data-block-action="up" title="Move block up" aria-label="Move block up">↑</button>
          <button type="button" class="board-block-action-btn" data-block-action="down" title="Move block down" aria-label="Move block down">↓</button>
          <button type="button" class="board-block-action-btn" data-block-action="edit" title="Edit component" aria-label="Edit component">Edit</button>
          <button type="button" class="board-block-action-btn is-danger" data-block-action="delete" title="Delete component" aria-label="Delete component">✕</button>
        </div>
      ` : ''}
    `;

    if (isOwner) {
      wrap.querySelector('[data-block-action="up"]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.moveBoardBlock(block.id, -1);
      });
      wrap.querySelector('[data-block-action="down"]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.moveBoardBlock(block.id, 1);
      });
      wrap.querySelector('[data-block-action="edit"]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openMicroComponentModal({
          mode: 'edit-board-block',
          blockId: block.id,
          componentType: block.componentType,
          data: block.data,
          placementType: block.afterSectionId ? 'board-after' : 'board-top',
          afterSectionId: block.afterSectionId || null
        });
      });
      wrap.querySelector('[data-block-action="delete"]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.deleteBoardBlock(block.id);
      });
    }

    return wrap;
  }

  moveBoardBlock(blockId, delta) {
    if (!this.requireAuth('reorder board blocks') || !this.isBoardOwner()) return;
    const blocks = this.ensureBoardBlocksArray();
    const idx = blocks.findIndex(b => b.id === blockId);
    if (idx === -1) return;

    const current = blocks[idx];
    const slotKey = current.afterSectionId || null;
    const slotIndices = [];
    blocks.forEach((b, i) => {
      if ((b.afterSectionId || null) === slotKey) slotIndices.push(i);
    });
    const posInSlot = slotIndices.indexOf(idx);
    const swapPos = posInSlot + delta;

    if (swapPos >= 0 && swapPos < slotIndices.length) {
      const targetIdx = slotIndices[swapPos];
      [blocks[idx], blocks[targetIdx]] = [blocks[targetIdx], blocks[idx]];
    } else {
      // Shift placement slot across sections when reaching slot boundary
      const sections = this.state.sections || [];
      const slots = [null, ...sections.map(s => s.id)];
      const curSlotPos = slots.indexOf(slotKey);
      const nextSlotPos = curSlotPos + delta;
      if (nextSlotPos < 0 || nextSlotPos >= slots.length) {
        this.showToast(delta < 0 ? 'Already at top of board' : 'Already at bottom of board');
        return;
      }
      current.afterSectionId = slots[nextSlotPos];
    }

    this.saveState();
    this.renderBoard();
    if (this.isBoardOwner()) this.syncSettingsToCloud();
  }

  async deleteBoardBlock(blockId) {
    if (!this.requireAuth('delete board blocks') || !this.isBoardOwner()) return;
    const blocks = this.getBoardBlocks();
    const block = blocks.find(b => b.id === blockId);
    if (!block) return;

    const label = getMicroComponentSummaryTitle(block.componentType, block.data);
    const confirmed = await this.showConfirmModal({
      title: 'Delete component?',
      message: `Remove "${label}" from the board?`,
      confirmLabel: 'Delete',
      danger: true
    });
    if (!confirmed) return;

    this.state.settings.boardBlocks = blocks.filter(b => b.id !== blockId);
    this.saveState();
    this.renderBoard();
    if (this.isBoardOwner()) this.syncSettingsToCloud();
    this.showToast(`Removed "${label}"`);
  }

  startCountdownTicker() {
    if (this._countdownTickerId) return;
    this._countdownTickerId = setInterval(() => {
      this.refreshCountdownDisplays();
    }, 1000);
  }

  refreshCountdownDisplays() {
    const nodes = document.querySelectorAll('[data-countdown-target]');
    if (nodes.length === 0) return;

    nodes.forEach(node => {
      const target = node.getAttribute('data-countdown-target');
      const parts = computeCountdownParts(target);
      const grid = node.querySelector('.micro-countdown-grid');
      const expEl = node.querySelector('.micro-countdown-expired-msg');

      node.classList.toggle('is-expired', parts.expired);
      if (grid) grid.hidden = parts.expired;
      if (expEl) expEl.hidden = !parts.expired;

      if (!parts.expired) {
        const daysEl = node.querySelector('[data-unit="days"]');
        const hrsEl = node.querySelector('[data-unit="hours"]');
        const minsEl = node.querySelector('[data-unit="mins"]');
        const secsEl = node.querySelector('[data-unit="secs"]');
        if (daysEl) daysEl.textContent = parts.days;
        if (hrsEl) hrsEl.textContent = parts.hours;
        if (minsEl) minsEl.textContent = parts.mins;
        if (secsEl) secsEl.textContent = parts.secs;
      }
    });
  }

  initMicroComponents() {
    this.microComponentModal = document.getElementById('microComponentModal');
    this.microComponentModalTitle = document.getElementById('microComponentModalTitle');
    this.microModalBackBtn = document.getElementById('microModalBackBtn');
    this.microComponentCloseBtn = document.getElementById('microComponentCloseBtn');
    this.microComponentPickerView = document.getElementById('microComponentPickerView');
    this.microComponentTypeGrid = document.getElementById('microComponentTypeGrid');
    this.microComponentConfigView = document.getElementById('microComponentConfigView');
    this.microPlacementSelect = document.getElementById('microPlacementSelect');
    this.microFullWidthToggleWrap = document.getElementById('microFullWidthToggleWrap');
    this.microFullWidthCheckbox = document.getElementById('microFullWidthCheckbox');
    this.microComponentFieldsContainer = document.getElementById('microComponentFieldsContainer');
    this.microComponentLivePreview = document.getElementById('microComponentLivePreview');
    this.microComponentCancelBtn = document.getElementById('microComponentCancelBtn');
    this.microComponentSaveBtn = document.getElementById('microComponentSaveBtn');

    this._microModalCtx = {
      mode: 'new',
      componentType: 'divider',
      data: getDefaultMicroComponentData('divider'),
      cardId: null,
      blockId: null,
      sectionId: null,
      afterSectionId: null,
      fullWidth: true
    };

    const addComponentBtn = document.getElementById('addComponentBtn');
    if (addComponentBtn) {
      addComponentBtn.addEventListener('click', () => {
        if (!this.requireAuth('add a component')) return;
        if (!this.isBoardOwner()) {
          this.showToast('Only the board owner can add board-level components');
          return;
        }
        this.openMicroComponentModal({ placementType: 'board-top' });
      });
    }

    if (!this.microComponentModal) {
      this.startCountdownTicker();
      return;
    }

    this.microComponentCloseBtn?.addEventListener('click', () => this.closeMicroComponentModal());
    this.microComponentCancelBtn?.addEventListener('click', () => this.closeMicroComponentModal());
    this.microModalBackBtn?.addEventListener('click', () => this.showMicroPickerStep());

    this.microComponentModal.addEventListener('click', (e) => {
      if (e.target === this.microComponentModal) {
        this.closeMicroComponentModal();
      }
    });

    this.microPlacementSelect?.addEventListener('change', () => {
      this.syncMicroPlacementControlVisibility();
      this.updateMicroLivePreview();
    });

    this.microFullWidthCheckbox?.addEventListener('change', () => {
      this.updateMicroLivePreview();
    });

    this.microComponentConfigView?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveMicroComponentModal();
    });

    this.startCountdownTicker();
  }

  openMicroComponentModal(opts = {}) {
    this.closeAllPopovers();
    if (!this.requireAuth('add or edit components')) return;
    if (!this.microComponentModal) return;

    const mode = opts.mode || 'new';
    const isEdit = mode === 'edit-card' || mode === 'edit-board-block';
    const firstSecId = this.state.sections?.[0]?.id || null;

    let initialPlacement = 'section:' + (opts.sectionId || firstSecId || '');
    if (opts.placementType === 'board-top') {
      initialPlacement = 'board:top';
    } else if (opts.placementType === 'board-after' && opts.afterSectionId) {
      initialPlacement = `board:${opts.afterSectionId}`;
    } else if (mode === 'edit-board-block') {
      initialPlacement = opts.afterSectionId ? `board:${opts.afterSectionId}` : 'board:top';
    } else if (!this.state.sections?.length && this.isBoardOwner()) {
      initialPlacement = 'board:top';
    }

    const componentType = opts.componentType || null;
    this._microModalCtx = {
      mode,
      componentType: componentType || 'divider',
      data: componentType
        ? normalizeMicroComponentData(componentType, opts.data || getDefaultMicroComponentData(componentType))
        : getDefaultMicroComponentData('divider'),
      cardId: opts.cardId || null,
      blockId: opts.blockId || null,
      sectionId: opts.sectionId || firstSecId,
      initialPlacement,
      fullWidth: opts.fullWidth !== undefined ? Boolean(opts.fullWidth) : true
    };

    this.populateMicroPlacementSelect(initialPlacement);
    if (this.microFullWidthCheckbox) {
      this.microFullWidthCheckbox.checked = this._microModalCtx.fullWidth;
    }

    if (componentType) {
      this.showMicroConfigStep(componentType, this._microModalCtx.data, isEdit);
    } else {
      this.showMicroPickerStep();
    }

    this.microComponentModal.hidden = false;
  }

  closeMicroComponentModal() {
    if (this.microComponentModal) {
      this.microComponentModal.hidden = true;
    }
  }

  populateMicroPlacementSelect(selectedValue) {
    if (!this.microPlacementSelect) return;
    const isOwner = this.isBoardOwner();
    const sections = this.state.sections || [];
    const options = [];

    sections.forEach(sec => {
      options.push({ value: `section:${sec.id}`, label: `Inside section: ${sec.title}` });
    });

    if (isOwner) {
      options.push({ value: 'board:top', label: 'Board block: Top of board (full width)' });
      sections.forEach(sec => {
        options.push({ value: `board:${sec.id}`, label: `Board block: After "${sec.title}"` });
      });
    }

    this.microPlacementSelect.innerHTML = options
      .map(opt => `<option value="${this.escapeHtml(opt.value)}">${this.escapeHtml(opt.label)}</option>`)
      .join('');

    if (options.some(o => o.value === selectedValue)) {
      this.microPlacementSelect.value = selectedValue;
    }
    this.syncMicroPlacementControlVisibility();
  }

  syncMicroPlacementControlVisibility() {
    const val = this.microPlacementSelect?.value || '';
    const isSectionPlacement = val.startsWith('section:');
    if (this.microFullWidthToggleWrap) {
      this.microFullWidthToggleWrap.style.display = isSectionPlacement ? 'inline-flex' : 'none';
    }
  }

  showMicroPickerStep() {
    if (!this.microComponentPickerView || !this.microComponentConfigView) return;
    this.microComponentPickerView.hidden = false;
    this.microComponentConfigView.hidden = true;
    if (this.microModalBackBtn) this.microModalBackBtn.hidden = true;
    if (this.microComponentModalTitle) this.microComponentModalTitle.textContent = 'Add Component';

    if (this.microComponentTypeGrid) {
      this.microComponentTypeGrid.innerHTML = '';
      MICRO_COMPONENT_META.forEach(meta => {
        const cardBtn = document.createElement('button');
        cardBtn.type = 'button';
        cardBtn.className = 'micro-picker-card';
        cardBtn.innerHTML = `
          <span class="micro-picker-card-icon">${meta.svg}</span>
          <span class="micro-picker-card-title">${this.escapeHtml(meta.label)}</span>
          <span class="micro-picker-card-desc">${this.escapeHtml(meta.shortDesc)}</span>
        `;
        cardBtn.addEventListener('click', () => {
          const freshData = getDefaultMicroComponentData(meta.type);
          this._microModalCtx.componentType = meta.type;
          this._microModalCtx.data = freshData;
          this.showMicroConfigStep(meta.type, freshData, false);
        });
        this.microComponentTypeGrid.appendChild(cardBtn);
      });
    }
  }

  showMicroConfigStep(componentType, data, isEdit = false) {
    if (!this.microComponentPickerView || !this.microComponentConfigView) return;
    this.microComponentPickerView.hidden = true;
    this.microComponentConfigView.hidden = false;

    const meta = MICRO_COMPONENT_META.find(m => m.type === componentType);
    const label = meta ? meta.label : 'Component';
    if (this.microComponentModalTitle) {
      this.microComponentModalTitle.textContent = isEdit ? `Edit ${label}` : `Configure ${label}`;
    }
    if (this.microModalBackBtn) {
      this.microModalBackBtn.hidden = isEdit;
    }
    if (this.microComponentSaveBtn) {
      this.microComponentSaveBtn.textContent = isEdit ? 'Save Changes' : 'Insert Component';
    }

    this._microModalCtx.componentType = componentType;
    this._microModalCtx.data = normalizeMicroComponentData(componentType, data);
    this.renderMicroComponentConfigFields(componentType, this._microModalCtx.data);
    this.syncMicroPlacementControlVisibility();
    this.updateMicroLivePreview();
  }

  renderMicroComponentConfigFields(componentType, data) {
    const container = this.microComponentFieldsContainer;
    if (!container) return;
    container.innerHTML = '';

    if (componentType === 'divider') {
      container.innerHTML = `
        <div class="micro-form-grid-2">
          <div class="micro-form-group">
            <label for="microDivStyle">Line Style</label>
            <select id="microDivStyle" class="tool-modal-input">
              <option value="solid" ${data.style === 'solid' ? 'selected' : ''}>Solid Line</option>
              <option value="dashed" ${data.style === 'dashed' ? 'selected' : ''}>Dashed Line</option>
              <option value="dotted" ${data.style === 'dotted' ? 'selected' : ''}>Dotted Line</option>
              <option value="spacer" ${data.style === 'spacer' ? 'selected' : ''}>Invisible Spacer</option>
            </select>
          </div>
          <div class="micro-form-group">
            <label for="microDivSpacing">Vertical Spacing</label>
            <select id="microDivSpacing" class="tool-modal-input">
              <option value="sm" ${data.spacing === 'sm' ? 'selected' : ''}>Compact</option>
              <option value="md" ${data.spacing === 'md' ? 'selected' : ''}>Medium</option>
              <option value="lg" ${data.spacing === 'lg' ? 'selected' : ''}>Tall</option>
            </select>
          </div>
        </div>
        <div class="micro-form-grid-2">
          <div class="micro-form-group">
            <label for="microDivLabel">Center Pill Label (optional)</label>
            <input type="text" id="microDivLabel" class="tool-modal-input" maxlength="80" placeholder="e.g. Week 4 Resources" value="${this.escapeHtml(data.label)}" />
          </div>
          <div class="micro-form-group">
            <label for="microDivColor">Accent Color (optional)</label>
            <div style="display:flex; gap:8px; align-items:center;">
              <input type="color" id="microDivColorPicker" value="${/^#[0-9a-f]{6}$/i.test(data.color || '') ? data.color : '#38bdf8'}" class="micro-color-input" />
              <input type="text" id="microDivColor" class="tool-modal-input" placeholder="Auto" value="${this.escapeHtml(data.color)}" />
            </div>
          </div>
        </div>
        <div class="micro-form-group">
          <label for="microDivThickness">Line Thickness</label>
          <select id="microDivThickness" class="tool-modal-input">
            <option value="1" ${Number(data.thickness) === 1 ? 'selected' : ''}>Thin (1px)</option>
            <option value="2" ${Number(data.thickness) === 2 ? 'selected' : ''}>Bold (2px)</option>
          </select>
        </div>
      `;
      const colorPicker = container.querySelector('#microDivColorPicker');
      const colorInput = container.querySelector('#microDivColor');
      colorPicker?.addEventListener('input', () => {
        if (colorInput) colorInput.value = colorPicker.value;
        this.updateMicroLivePreview();
      });
    } else if (componentType === 'text-block') {
      container.innerHTML = `
        <div class="micro-form-group">
          <label for="microTextHeading">Heading</label>
          <input type="text" id="microTextHeading" class="tool-modal-input" maxlength="140" placeholder="e.g. Welcome to Physics Resources" value="${this.escapeHtml(data.heading)}" />
        </div>
        <div class="micro-form-group">
          <label for="microTextBody">Body / Instructions</label>
          <textarea id="microTextBody" class="tool-modal-input micro-textarea" rows="3" maxlength="2000" placeholder="Write notes, class expectations, or section guidance...">${this.escapeHtml(data.body)}</textarea>
        </div>
        <div class="micro-form-grid-3">
          <div class="micro-form-group">
            <label for="microTextAlign">Alignment</label>
            <select id="microTextAlign" class="tool-modal-input">
              <option value="left" ${data.align === 'left' ? 'selected' : ''}>Left</option>
              <option value="center" ${data.align === 'center' ? 'selected' : ''}>Center</option>
              <option value="right" ${data.align === 'right' ? 'selected' : ''}>Right</option>
            </select>
          </div>
          <div class="micro-form-group">
            <label for="microTextSize">Text Scale</label>
            <select id="microTextSize" class="tool-modal-input">
              <option value="sm" ${data.size === 'sm' ? 'selected' : ''}>Small</option>
              <option value="md" ${data.size === 'md' ? 'selected' : ''}>Medium</option>
              <option value="lg" ${data.size === 'lg' ? 'selected' : ''}>Large</option>
            </select>
          </div>
          <div class="micro-form-group">
            <label for="microTextTone">Background</label>
            <select id="microTextTone" class="tool-modal-input">
              <option value="auto" ${data.tone === 'auto' ? 'selected' : ''}>Frameless</option>
              <option value="card" ${data.tone === 'card' ? 'selected' : ''}>Frosted Surface</option>
            </select>
          </div>
        </div>
      `;
    } else if (componentType === 'countdown') {
      container.innerHTML = `
        <div class="micro-form-group">
          <label for="microCdTitle">Countdown Title</label>
          <input type="text" id="microCdTitle" class="tool-modal-input" maxlength="120" placeholder="e.g. Midterm Exam Starts In" value="${this.escapeHtml(data.title)}" />
        </div>
        <div class="micro-form-grid-2">
          <div class="micro-form-group">
            <label for="microCdTarget">Target Date & Time</label>
            <input type="datetime-local" id="microCdTarget" class="tool-modal-input" value="${this.escapeHtml(data.targetDate)}" required />
          </div>
          <div class="micro-form-group">
            <label for="microCdAccent">Accent Color</label>
            <input type="color" id="microCdAccent" class="micro-color-input micro-color-full" value="${this.escapeHtml(data.accent || '#de3163')}" />
          </div>
        </div>
        <div class="micro-form-group">
          <label for="microCdExpired">Message When Finished</label>
          <input type="text" id="microCdExpired" class="tool-modal-input" maxlength="100" placeholder="Time is up!" value="${this.escapeHtml(data.expiredText)}" />
        </div>
      `;
    } else if (componentType === 'faq') {
      container.innerHTML = `
        <div class="micro-form-group">
          <label for="microFaqTitle">FAQ Heading (optional)</label>
          <input type="text" id="microFaqTitle" class="tool-modal-input" maxlength="120" placeholder="e.g. Student FAQ" value="${this.escapeHtml(data.title)}" />
        </div>
        <div class="micro-form-group">
          <label>Questions & Answers</label>
          <div id="microFaqRows" class="micro-repeater-list"></div>
          <button type="button" id="microAddFaqRowBtn" class="micro-add-row-btn">+ Add Q&A item</button>
        </div>
      `;
      const rowsWrap = container.querySelector('#microFaqRows');
      const appendFaqRow = (q = '', a = '') => {
        if (!rowsWrap) return;
        const row = document.createElement('div');
        row.className = 'micro-repeater-card';
        row.innerHTML = `
          <div class="micro-repeater-card-head">
            <input type="text" class="tool-modal-input micro-faq-q-input" placeholder="Question" maxlength="240" value="${this.escapeHtml(q)}" />
            <button type="button" class="micro-remove-row-btn" title="Remove item" aria-label="Remove item">&times;</button>
          </div>
          <textarea class="tool-modal-input micro-textarea micro-faq-a-input" rows="2" placeholder="Answer..." maxlength="1500">${this.escapeHtml(a)}</textarea>
        `;
        row.querySelector('.micro-remove-row-btn')?.addEventListener('click', () => {
          if (rowsWrap.children.length <= 1) {
            this.showToast('FAQ needs at least 1 item');
            return;
          }
          row.remove();
          this.updateMicroLivePreview();
        });
        row.addEventListener('input', () => this.updateMicroLivePreview());
        rowsWrap.appendChild(row);
      };
      (data.items || []).forEach(it => appendFaqRow(it.q, it.a));
      container.querySelector('#microAddFaqRowBtn')?.addEventListener('click', () => {
        if (rowsWrap && rowsWrap.children.length >= 20) {
          this.showToast('Maximum 20 FAQ items allowed');
          return;
        }
        appendFaqRow('', '');
        this.updateMicroLivePreview();
      });
    } else if (componentType === 'link-buttons') {
      container.innerHTML = `
        <div class="micro-form-grid-2">
          <div class="micro-form-group">
            <label for="microLinksTitle">Group Heading (optional)</label>
            <input type="text" id="microLinksTitle" class="tool-modal-input" maxlength="120" placeholder="e.g. Class Quick Links" value="${this.escapeHtml(data.title)}" />
          </div>
          <div class="micro-form-group">
            <label for="microLinksLayout">Button Layout</label>
            <select id="microLinksLayout" class="tool-modal-input">
              <option value="row" ${data.layout === 'row' ? 'selected' : ''}>Horizontal Pills (Wrap)</option>
              <option value="stack" ${data.layout === 'stack' ? 'selected' : ''}>Stacked Full Width</option>
            </select>
          </div>
        </div>
        <div class="micro-form-group">
          <label>Link Buttons</label>
          <div id="microLinkRows" class="micro-repeater-list"></div>
          <button type="button" id="microAddLinkRowBtn" class="micro-add-row-btn">+ Add link button</button>
        </div>
      `;
      const rowsWrap = container.querySelector('#microLinkRows');
      const appendLinkRow = (item = { icon: '🔗', label: '', url: '', color: '#014e62' }) => {
        if (!rowsWrap) return;
        const row = document.createElement('div');
        row.className = 'micro-repeater-card';
        row.innerHTML = `
          <div class="micro-link-row-grid">
            <input type="text" class="tool-modal-input micro-link-icon-input" maxlength="6" placeholder="🔗" value="${this.escapeHtml(item.icon || '🔗')}" />
            <input type="text" class="tool-modal-input micro-link-label-input" maxlength="60" placeholder="Button label" value="${this.escapeHtml(item.label || '')}" />
            <input type="color" class="micro-color-input micro-link-color-input" value="${this.escapeHtml(item.color || '#014e62')}" title="Button color" />
            <button type="button" class="micro-remove-row-btn" title="Remove button" aria-label="Remove button">&times;</button>
          </div>
          <input type="url" class="tool-modal-input micro-link-url-input" maxlength="500" placeholder="https://..." value="${this.escapeHtml(item.url || '')}" />
        `;
        row.querySelector('.micro-remove-row-btn')?.addEventListener('click', () => {
          if (rowsWrap.children.length <= 1) {
            this.showToast('At least 1 link button is required');
            return;
          }
          row.remove();
          this.updateMicroLivePreview();
        });
        row.addEventListener('input', () => this.updateMicroLivePreview());
        rowsWrap.appendChild(row);
      };
      (data.items || []).forEach(it => appendLinkRow(it));
      container.querySelector('#microAddLinkRowBtn')?.addEventListener('click', () => {
        if (rowsWrap && rowsWrap.children.length >= 12) {
          this.showToast('Maximum 12 buttons allowed');
          return;
        }
        appendLinkRow({ icon: '🔗', label: 'New Link', url: 'https://', color: '#014e62' });
        this.updateMicroLivePreview();
      });
    } else {
      // callout
      container.innerHTML = `
        <div class="micro-form-grid-2">
          <div class="micro-form-group">
            <label for="microCalloutVariant">Banner Style</label>
            <select id="microCalloutVariant" class="tool-modal-input">
              <option value="info" ${data.variant === 'info' ? 'selected' : ''}>Info (Blue)</option>
              <option value="tip" ${data.variant === 'tip' ? 'selected' : ''}>Study Tip (Green)</option>
              <option value="warning" ${data.variant === 'warning' ? 'selected' : ''}>Important (Amber)</option>
              <option value="deadline" ${data.variant === 'deadline' ? 'selected' : ''}>Deadline Alert (Pink)</option>
            </select>
          </div>
          <div class="micro-form-group">
            <label for="microCalloutIcon">Icon / Emoji</label>
            <input type="text" id="microCalloutIcon" class="tool-modal-input" maxlength="8" value="${this.escapeHtml(data.icon)}" />
          </div>
        </div>
        <div class="micro-form-group">
          <label for="microCalloutTitle">Title</label>
          <input type="text" id="microCalloutTitle" class="tool-modal-input" maxlength="140" placeholder="e.g. Important Announcement" value="${this.escapeHtml(data.title)}" />
        </div>
        <div class="micro-form-group">
          <label for="microCalloutBody">Message</label>
          <textarea id="microCalloutBody" class="tool-modal-input micro-textarea" rows="3" maxlength="1500" placeholder="Announcement details...">${this.escapeHtml(data.body)}</textarea>
        </div>
      `;
      const variantSel = container.querySelector('#microCalloutVariant');
      const iconInp = container.querySelector('#microCalloutIcon');
      variantSel?.addEventListener('change', () => {
        const meta = CALLOUT_VARIANTS[variantSel.value];
        if (meta && iconInp) {
          iconInp.value = meta.defaultIcon;
        }
      });
    }

    container.querySelectorAll('input, textarea, select').forEach(el => {
      el.addEventListener('input', () => this.updateMicroLivePreview());
      el.addEventListener('change', () => this.updateMicroLivePreview());
    });
  }

  collectMicroComponentFormData(componentType) {
    const c = this.microComponentFieldsContainer;
    if (!c) return getDefaultMicroComponentData(componentType);

    if (componentType === 'divider') {
      return normalizeMicroComponentData('divider', {
        style: c.querySelector('#microDivStyle')?.value,
        spacing: c.querySelector('#microDivSpacing')?.value,
        label: c.querySelector('#microDivLabel')?.value,
        color: c.querySelector('#microDivColor')?.value,
        thickness: c.querySelector('#microDivThickness')?.value
      });
    }
    if (componentType === 'text-block') {
      return normalizeMicroComponentData('text-block', {
        heading: c.querySelector('#microTextHeading')?.value,
        body: c.querySelector('#microTextBody')?.value,
        align: c.querySelector('#microTextAlign')?.value,
        size: c.querySelector('#microTextSize')?.value,
        tone: c.querySelector('#microTextTone')?.value
      });
    }
    if (componentType === 'countdown') {
      return normalizeMicroComponentData('countdown', {
        title: c.querySelector('#microCdTitle')?.value,
        targetDate: c.querySelector('#microCdTarget')?.value,
        accent: c.querySelector('#microCdAccent')?.value,
        expiredText: c.querySelector('#microCdExpired')?.value
      });
    }
    if (componentType === 'faq') {
      const items = [];
      c.querySelectorAll('#microFaqRows .micro-repeater-card').forEach(row => {
        const q = row.querySelector('.micro-faq-q-input')?.value?.trim() || '';
        const a = row.querySelector('.micro-faq-a-input')?.value?.trim() || '';
        if (q || a) items.push({ q, a });
      });
      return normalizeMicroComponentData('faq', {
        title: c.querySelector('#microFaqTitle')?.value,
        items
      });
    }
    if (componentType === 'link-buttons') {
      const items = [];
      c.querySelectorAll('#microLinkRows .micro-repeater-card').forEach(row => {
        const label = row.querySelector('.micro-link-label-input')?.value?.trim() || '';
        const url = row.querySelector('.micro-link-url-input')?.value?.trim() || '';
        const icon = row.querySelector('.micro-link-icon-input')?.value?.trim() || '🔗';
        const color = row.querySelector('.micro-link-color-input')?.value || '#014e62';
        if (label) items.push({ label, url, icon, color });
      });
      return normalizeMicroComponentData('link-buttons', {
        title: c.querySelector('#microLinksTitle')?.value,
        layout: c.querySelector('#microLinksLayout')?.value,
        items
      });
    }
    return normalizeMicroComponentData('callout', {
      variant: c.querySelector('#microCalloutVariant')?.value,
      icon: c.querySelector('#microCalloutIcon')?.value,
      title: c.querySelector('#microCalloutTitle')?.value,
      body: c.querySelector('#microCalloutBody')?.value
    });
  }

  updateMicroLivePreview() {
    if (!this.microComponentLivePreview) return;
    const type = this._microModalCtx?.componentType || 'divider';
    const data = this.collectMicroComponentFormData(type);
    const isBoardLevel = (this.microPlacementSelect?.value || '').startsWith('board:');
    this.microComponentLivePreview.innerHTML = renderMicroComponentInnerHtml(type, data, { isBoardLevel });
    this.refreshCountdownDisplays();
  }

  async saveMicroComponentModal() {
    if (!this.requireAuth('save components')) return;
    const ctx = this._microModalCtx;
    const componentType = ctx.componentType;
    const data = this.collectMicroComponentFormData(componentType);
    const placement = this.microPlacementSelect?.value || '';
    const fullWidth = this.microFullWidthCheckbox?.checked ?? true;
    const summaryTitle = getMicroComponentSummaryTitle(componentType, data);

    const isTargetBoard = placement.startsWith('board:');
    const targetAfterSectionId = isTargetBoard
      ? (placement === 'board:top' ? null : placement.slice('board:'.length))
      : null;
    const targetSectionId = !isTargetBoard && placement.startsWith('section:')
      ? placement.slice('section:'.length)
      : (this.state.sections?.[0]?.id || null);

    if (isTargetBoard && !this.isBoardOwner()) {
      this.showToast('Only the board owner can place board-level blocks');
      return;
    }

    // Remove previous item if switching scope between section card <-> board block
    if (ctx.mode === 'edit-card' && isTargetBoard && ctx.cardId) {
      const found = this.findCardAndSection(ctx.cardId);
      if (found) {
        found.section.cards = found.section.cards.filter(c => c.id !== ctx.cardId);
        if (this.backend && this.backend.isConnected) {
          this.backend.deletePost(ctx.cardId);
        }
      }
    } else if (ctx.mode === 'edit-board-block' && !isTargetBoard && ctx.blockId) {
      this.state.settings.boardBlocks = this.getBoardBlocks().filter(b => b.id !== ctx.blockId);
      if (this.isBoardOwner()) this.syncSettingsToCloud();
    }

    if (isTargetBoard) {
      const blocks = this.ensureBoardBlocksArray();
      if (ctx.mode === 'edit-board-block' && ctx.blockId) {
        const existing = blocks.find(b => b.id === ctx.blockId);
        if (existing) {
          existing.componentType = componentType;
          existing.data = data;
          existing.afterSectionId = targetAfterSectionId;
        } else {
          blocks.push({
            id: 'blk-' + Date.now(),
            componentType,
            data,
            afterSectionId: targetAfterSectionId,
            createdAt: new Date().toISOString()
          });
        }
      } else {
        blocks.push({
          id: 'blk-' + Date.now(),
          componentType,
          data,
          afterSectionId: targetAfterSectionId,
          createdAt: new Date().toISOString()
        });
      }

      this.saveState();
      this.closeMicroComponentModal();
      this.renderBoard();
      if (this.isBoardOwner()) this.syncSettingsToCloud();
      this.showToast(`Saved board block: ${summaryTitle}`);
      return;
    }

    // Target is inside a section as a special post card
    const targetSection = (this.state.sections || []).find(s => s.id === targetSectionId) || this.state.sections?.[0];
    if (!targetSection) {
      this.showToast('No section found on this board');
      return;
    }

    if (ctx.mode === 'edit-card' && ctx.cardId) {
      const found = this.findCardAndSection(ctx.cardId);
      if (found) {
        const { card, section: oldSection } = found;
        card.title = summaryTitle;
        card.type = 'micro-component';
        card.attachment = { type: 'micro-component', componentType, data, fullWidth };
        if (oldSection.id !== targetSection.id) {
          oldSection.cards = oldSection.cards.filter(c => c.id !== card.id);
          targetSection.cards.push(card);
        }
        this.saveState();
        this.closeMicroComponentModal();
        this.renderBoard();
        this.showToast(`Updated ${summaryTitle}`);
        if (this.backend && this.backend.isConnected) {
          this.backend.updatePost(card, targetSection.id);
        }
        return;
      }
    }

    const authUserId = this.backend?.getValidAuthUserId ? this.backend.getValidAuthUserId() : null;
    const authorName = this.backend?.currentUser?.name || 'Anonymous';
    const newCard = {
      id: 'card-' + Date.now(),
      title: summaryTitle,
      body: '',
      authorId: authUserId,
      authorName,
      pinned: false,
      color: 'white',
      type: 'micro-component',
      attachment: {
        type: 'micro-component',
        componentType,
        data,
        fullWidth
      },
      reactions: 0,
      hasReacted: false,
      createdAt: new Date().toISOString()
    };

    if (this.state.settings?.newPostPosition === 'first') {
      targetSection.cards.unshift(newCard);
    } else {
      targetSection.cards.push(newCard);
    }

    this.saveState();
    this.closeMicroComponentModal();
    this.renderBoard();
    this.showToast(`Added ${summaryTitle} to ${targetSection.title}`);

    if (this.backend && this.backend.isConnected) {
      this.backend.createPost(newCard, targetSection.id);
    }
  }

  escapeHtml(str) {
    return escapeHtml(str);
  }

  sanitizeUrl(url, fallback = '') {
    return sanitizeUrl(url, fallback);
  }
}
