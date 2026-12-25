import { AndroidInstance } from './androidInstance_en';

interface BaseResponse {
  readonly code: number;
  readonly msg?: string;
}
export interface OnInitSuccessResponse {
  readonly code: number;
  readonly msg?: string;
  readonly description?: any;
}

/**
 *
 * Usually the reconnection time exceeds two minutes (for example, disconnected or the in mobile switches to the background, and the reconnection is triggered after two minutes)
 * The system will automatically recycle the instance, and it will return code > 0, needs to init and createSession
 *
 * code=-7 setRemoteDescription failed
 * code=-6 Mode forbidden
 * code=-3 Retries exceeded, needs to init and createSession
 * code=-2 Auto reconnecting
 * code=-1 Connect failed, try again alter
 * code>0 Proxy error, connect failed, needs to init and createSession
 * @ignore
 */
export interface OnConnectFailedResponse extends BaseResponse {}

export interface OnConnectSuccessResponse {
  readonly code: number;
  readonly seat_index?: number; // Seat index, multi-player cloud gaming scene
  readonly role?: string; // Role, multi-player cloud gaming scene
}

/**
 * code=-2 Failed to get H264 encoding
 * code=-1 Failed to setRemoteDescription
 * code=0 Success
 * code=1 System busy
 * code=2 Token illegal
 * code=3 Insufficient user bandwidth
 * code=4 Insufficient resources, no resource available
 * code=5 Session failed, need to retry
 * code=6 Incorrect media description information
 * code=7 Launch game failed
 * code=100 Proxy error
 * code=255	Device does not support webrtc
 * @ignore
 */
export interface OnWebrtcStatusChangeResponse extends BaseResponse {}

/**
 * code=-2 Create offer failed, need to init and createSession
 * code=-1 Need to reconnect, when fps is 0 for 10s, can not receive stream, connection timeout or ice disconnected. If you passed init param `reconnect: true`, SDK will reconnect automatically, or you can reconnect manually.
 * code=0	Server close
 * code=1	User repeated connection (kick_out)
 * code=2 The user's heartbeat times out, the webrtc server actively disconnects, and this message may be lost
 * @ignore
 */
export interface OnDisconnectResponse extends BaseResponse {}

export interface WebrtcStats {
  readonly bit_rate?: number; // Bit rate received by the client, unit: Mbps
  readonly cpu?: number | string; // Cloud CPU usage
  readonly gpu?: string; // Cloud GPU usage
  readonly delay?: number; // The delay from the client receiving the image frame to the decoding display, unit: ms, iOS may not receive
  readonly fps?: number; // FPS
  readonly load_cost_time?: number; // unit: Mbps
  readonly nack?: number;
  readonly packet_lost?: number;
  readonly packet_received?: number;
  readonly rtt?: number; // DataChannel rtt, unit: ms
  readonly raw_rtt?: number; // Webrtc Stun rtt, unit: ms
  readonly edge_rtt?: number; // Edge rtt, unit: ms
  readonly timestamp?: number;
}

export interface MediaStats {
  videoStats: {
    readonly fps: number;
    readonly rtt: number;
    readonly raw_rtt: number;
    readonly edge_rtt: number;
    readonly bit_rate: number;
    readonly packet_lost: number;
    readonly packet_received: number;
    readonly packet_loss_rate: number;
    readonly nack: number;
    readonly jitter_buffer: number;
    readonly width: number;
    readonly height: number;
    readonly codec: string;
  };
  audioStats: {
    readonly sample_rate: number;
    readonly channels: number;
    readonly bit_rate: number;
    readonly packet_lost: number;
    readonly packet_received: number;
    readonly packet_loss_rate: number;
    readonly nack: number;
    readonly jitter_buffer: number;
    readonly concealed_samples: number;
    readonly concealment_events: number;
    readonly codec: string;
  };
}

/**
 * latency values
 * value=0 NETWORK_NORMAL
 * value=1 NETWORK_CONGESTION
 * value=2 NACK_RISING
 * value=3 HIGH_DELAY
 * value=4 NETWORK_JITTER
 * @ignore
 */
export interface OnNetworkChangeResponse {
  readonly status: 'idle' | 'noflow' | 'noflowcenter' | 'stats' | 'jitter' | 'openurl' | 'latency';
  readonly times?: number;
  readonly stats?: WebrtcStats;
  readonly data?: {
    code?: number;
    value?: number | string;
    message?: string;
    begin?: number;
    finish?: number;
  };
}

/**
 *  Touch Type valid values: `touchstart`, `touchmove`, `touchend`, `touchcancel`.
 */
export type TouchType = 'touchstart' | 'touchmove' | 'touchend' | 'touchcancel' | string;

/**
 * onTouchEvent response OnTouchEventResponse[]
 * @ignore
 */
export interface OnTouchEventResponse {
  /**
   * identifier
   */
  readonly id: number;
  /**
   * Touch Type valid values: `touchstart`, `touchmove`, `touchend`, `touchcancel`.
   */
  readonly type: TouchType;
  /**
   * The X coordinate of the video view
   */
  readonly x: number;
  /**
   * The Y coordinate of the video view
   */
  readonly y: number;
  /**
   * The X coordinate of the page
   */
  readonly pageX: number;
  /**
   * The Y coordinate of the page
   */
  readonly pageY: number;
  /**
   * The delta movement of X coordinate
   */
  readonly movementX: number;
  /**
   * The delta movement of Y coordinate
   */
  readonly movementY: number;
}

export interface OnGameStartCompleteResponse {
  readonly request_id: string;
  readonly app_id: number;
  readonly user_id: string;
  readonly game_id: string;
  readonly status: number; // 0 success 1 failed
}

export interface OnGameStopResponse {
  readonly user_id: string;
  readonly game_name: string;
  readonly timestamp: number;
  readonly message: string;
}

export interface OnLoadGameArchiveResponse {
  readonly user_id: string;
  readonly game_id: string;
  readonly name: string; // Archive filename
  readonly url: string; // Archive download url
  readonly status: number; // 0: load success 1: load failed 2: verify failed 3: unzip failed 4: other errors 5: downloading
  readonly save_type: 'Auto' | 'Normal';
  readonly category_id: string;
  readonly archive_size: number;
  readonly loaded_size: number;
}
export interface OnSaveGameArchiveResponse {
  readonly user_id: string;
  readonly game_id: string;
  readonly name: string; // Archive filename
  readonly md5: string;
  readonly status: number; // 0: success 1: failed 2: zip failed 3: other errors 4: uploading
  readonly save_type: 'Auto' | 'Normal';
  readonly category_id: string;
  readonly archive_size: number;
  readonly saved_size: number;
}

export interface ServerSideDescriptionGameConfig {
  readonly sdk_conf: {
    login_helper?: any;
    virtual_keys?: any;
    user_keys?: any;
    cursor_mode?: number;
    webdraft_level?: number;
    connect_timeout?: number;
    noflow_timeout?: number;
    cursor_scale?: number;
    cursor_style?: 'standard' | 'default_huge';
    bgimg_url?: string;
    default_cursor_url?: string;
    lock_by_mouseright?: boolean;
    keep_lastframe?: boolean;
    mobile_show_cursor?: boolean;
    enable_event_intercept?: boolean;
  };
  readonly GameEncodePreset?: any;
  readonly GameRunningInfo?: any;
}

export interface ServerSideDescriptionFeatureSwitch {
  network_event_script?: {
    loss_rate_threshold?: number;
    nack_rate_threshold?: number;
    rtt_avg_threshold?: number;
    rtt_dev_threshold?: number;
    notify_threshold?: number;
  };
}

export interface ServerSideDescription {
  readonly app_id?: number;
  readonly game_id?: string;
  readonly group_id?: string;
  /**
   * code=-2 Failed to get H264 encoding
   * code=-1 Failed to setRemoteDescription
   * code=0	Success
   * code=1	System busy (can retry)
   * code=2	Token illegal
   * code=6	SDP error
   * code=8	Waiting for host to connect
   * code=9	The role has reached the limit
   * code=100 Proxy error
   */
  readonly code?: number;
  readonly msg?: string;
  readonly message?: string;
  readonly type?: string;
  readonly sdp?: string;
  readonly server_ip?: string;
  readonly server_version?: string;
  readonly server_port?: string;
  readonly region?: string;
  readonly instance_id?: string;
  readonly instance_type?: string; // L1 S1 M1
  readonly request_id?: string;
  readonly user_id?: string;
  readonly user_ip?: string;
  readonly game_config?: ServerSideDescriptionGameConfig;
  readonly feature_switch?: ServerSideDescriptionFeatureSwitch;
  readonly role?: string;
  readonly metric_key?: string;
  readonly plat?: 'android' | 'pc' | 'Android';
  readonly sig_key?: string;
  readonly host_name?: string; // Only in mobile game
  readonly video?: {
    height: number;
    width: number;
  };
  readonly video_codec?: string;
  readonly screen_config?: {
    width: number;
    height: number;
    orientation: 'landscape' | 'portrait';
    degree: '0_degree' | '90_degree' | '180_degree' | '270_degree';
  };
  /**
   * The webrtc structure returned by Proxy
   */
  readonly WebrtcResponse?: {
    Code: number;
    Msg: string;
    Sdp: string;
  };
  input_seat?: number;
  video_mime_type: string;
  audio_mime_type: string;
  readonly proxy?: {
    edge: string;
    uploader: string;
    proxy_delay: number;
  };
}

/**
 * When the cloud input state changes, it will be triggered, You can judge whether the input box is focused.
 * @ignore
 */
export interface OnInputStatusChangeResponse {
  readonly field_type: 'normal_input' | 'unfocused';
  readonly status: 'disabled' | 'enabled';
}

/**
 * Gamepad connection status
 * @ignore
 */
export interface OnGamepadConnectChangeResponse {
  readonly status: 'gamepadconnect' | 'gamepaddisconnect';
  readonly index: number;
  readonly gamepad?: Gamepad;
}

/**
 * Cursor show/hide, only trigger when status changed.
 * @ignore
 */
export interface OnCursorShowStatChangeResponse {
  readonly oldStatus: boolean;
  readonly newStatus: boolean;
}

/**
 * Cloud config changed, only trigger when status changed.
 * @ignore
 */
export interface OnConfigurationChangeResponse {
  readonly screen_config: {
    width: number;
    height: number;
    degree: '0_degree' | '90_degree' | '180_degree' | '270_degree';
    orientation: 'landscape' | 'portrait';
    deg?: 0 | 90 | 180 | 270;
  };
}

/**
 * Cloud screen resolution changed.
 * @ignore
 */
export interface OnRemoteScreenResolutionChangeResponse {
  width: number;
  height: number;
  top: number;
  left: number;
}

export interface SeatsInfo {
  players: {
    name: string;
    seat_index: number;
    /**
     * 0 host forbid mic
     * 1 close mic(self)
     * 2 open mic
     */
    mic_status: number;
  }[];
  viewers: {
    name: string;
    seat_index: number;
    /**
     * 0 host forbid mic
     * 1 close mic(self)
     * 2 open mic
     */
    mic_status: number;
  }[];
}

export interface SeatChangeInfo {
  user_id: string;
  to_role?: 'viewer' | 'player';
  seat_index?: number;
}

export interface ChangeMicStatusResponse {
  type?: string; // mic_status
  /**
   * 0: Success
   * -2: NoAuthorized
   * -4: NoSuchUser
   */
  code: number;
  /**
   * 0 host forbid mic
   * 1 close mic(self)
   * 2 open mic
   */
  status?: number;
  user_id?: string;
}

export interface OnMultiPlayerChangeResponse {
  readonly user_state?: {
    state: 'offline' | 'online';
    user_id: string;
  };
  readonly seats_info?: SeatsInfo;
  /**
   * Only host can receive this message.
   */
  readonly submit_seat_change?: SeatChangeInfo;
}

export type EventAutoPlayResponse = {
  readonly type: 'autoplay';
  readonly data: {
    code: number; // 0 success -1 failed
    message: string;
  };
};

export type EventIdleResponse = {
  readonly type: 'idle';
  readonly data: {
    times: number;
  };
};

export type OnEventAutoplayResponse = {
  type: 'autoplay';
  data: {
    code: number; // 0 success -1 failed
    message: string;
    mediaType?: 'video' | 'audio';
  };
};

export type OnEventFirstFrameResponse = {
  type: 'first_frame';
  data: {
    /**
     * First frame cost, counted from access() called
     */
    duration: number;
    /**
     * video width
     */
    width: number;
    /**
     * video height
     */
    height: number;
  };
};

export type OnEventFirstFrameReceivedResponse = {
  type: 'first_frame_received';
  data: {};
};

export type OnEventControlReadyResponse = {
  type: 'control_ready';
  data: {
    /**
     * Time cost of the control channel (ack dataChannel) being ready, calculated from access
     */
    duration: number;
  };
};

export type OnEventVideoPlayStateResponse = {
  type: 'video_state';
  data: {
    code: number; // 0 playing 1 pause 2 ended
    message: string;
  };
};

export type OnEventAudioPlayStateResponse = {
  type: 'audio_state';
  data: {
    code: number; // 0 playing 1 pause 2 ended
    message: string;
  };
};

export type OnEventIdleResponse = {
  type: 'idle';
  data: {
    times: number;
  };
};

export type OnEventOpenUrlResponse = {
  type: 'openurl';
  data: {
    value: string;
  };
};

export type OnEventWebrtcStatsResponse = {
  type: 'webrtc_stats';
  data: WebrtcStats;
};

export type OnEventMediaStatsResponse = {
  type: 'media_stats';
  data: MediaStats;
};

export type OnEventNoflowResponse = {
  type: 'noflow';
  data?: {};
};

export type OnEventNoflowcenterResponse = {
  type: 'noflowcenter';
  data?: {};
};

export type OnEventLatencyResponse = {
  type: 'latency';
  data: {
    value: number;
    /**
     * latency values
     * value=0 NETWORK_NORMAL
     * value=1 NETWORK_CONGESTION
     * value=2 NACK_RISING
     * value=3 HIGH_DELAY
     * value=4 NETWORK_JITTER
     */
    message: string;
  };
};

export type OnEventPointerLockErrorResponse = {
  type: 'pointerlockerror';
  data?: {};
};

/**
 * Usually the http protocol will fail to read clipboard
 */
export type OnEventReadClipboardErrorResponse = {
  type: 'readclipboarderror';
  data?: {
    message?: any;
  };
};

/**
 * ICE connection state callback
 */
export type OnEventIceConnectionStateChangeResponse = {
  type: 'ice_state';
  data?: {
    value?: 'connected' | 'disconnected';
  };
};

export type OnEventTokenNotFoundResponse = {
  type: 'token_not_found';
  data?: {
    instance_ids: string[];
  };
};

export type OnEventCameraStatusResponse = {
  type: 'camera_status';
  data?: {
    status: 'open_back' | 'open_front' | 'close';
    width?: number;
    height?: number;
  };
};

export type OnEventMicStatusResponse = {
  type: 'mic_status';
  data?: {
    status: 'open' | 'close';
  };
};

export type OnEventKickOutResponse = {
  type: 'kick_out';
  data: {
    instance_id: string;
    message: string;
  };
};

export type OnEventResponse =
  | OnEventAutoplayResponse
  | OnEventFirstFrameResponse
  | OnEventFirstFrameReceivedResponse
  | OnEventControlReadyResponse
  | OnEventVideoPlayStateResponse
  | OnEventAudioPlayStateResponse
  | OnEventIdleResponse
  | OnEventOpenUrlResponse
  | OnEventWebrtcStatsResponse
  | OnEventMediaStatsResponse
  | OnEventNoflowResponse
  | OnEventNoflowcenterResponse
  | OnEventLatencyResponse
  | OnEventPointerLockErrorResponse
  | OnEventReadClipboardErrorResponse
  | OnEventIceConnectionStateChangeResponse
  | OnEventTokenNotFoundResponse
  | OnEventMicStatusResponse
  | OnEventCameraStatusResponse
  | OnEventKickOutResponse;

export type OnAndroidInstanceEventResponse =
  | OnAndroidInstanceTransMessageResponse
  | OnAndroidInstanceSystemUSageResponse
  | OnAndroidInstanceClipboardEventResponse
  | OnAndroidInstanceNotificationEventResponse
  | OnAndroidInstanceSystemStatusResponse
  | OnAndroidInstanceDistributeProgressEventResponse
  | OnAndroidInstanceGroupJoinEventResponse
  | OnAndroidInstanceSetSyncListEventResponse
  | OnAndroidInstanceTouchEventResponse;

export type OnAndroidInstanceTransMessageResponse = {
  type: 'trans_message';
  data: {
    package_name: string;
    msg: string;
  };
};

export type OnAndroidInstanceSystemUSageResponse = {
  type: 'system_usage';
  data: {
    cpu_usage: number;
    mem_usage: number;
    gpu_usage: number;
  };
};

export type OnAndroidInstanceClipboardEventResponse = {
  type: 'clipboard_event';
  data: {
    text: string;
    writeText?: boolean;
  };
};

export type OnAndroidInstanceNotificationEventResponse = {
  type: 'notification_event';
  data: {
    package_name: string;
    title: string;
    text: string;
  };
};

export type OnAndroidInstanceSystemStatusResponse = {
  type: 'system_status';
  data: {
    /**
     * navigator visibility
     */
    nav_visible: boolean;
    /**
     * volume [0 - 100]
     */
    music_volume: number;
  };
};

export type OnAndroidInstanceDistributeProgressEventResponse = {
  type: 'distribute_progress_event';
  data: {
    /**
     * UNSUPPORTED image is not supported
     * BUSY distributing other applications
     */
    state: 'SUCCESS' | 'UNSUPPORTED' | 'BUSY' | 'FAIL';
    package_name: string;
  };
};

export type OnAndroidInstanceGroupJoinEventResponse = {
  type: 'join';
  data: {
    /**
     * 0 success, others failed
     */
    code: number;
    message: string;
    /**
     * Echo of the request seq. Match with consecutive joinGroupControl calls.
     */
    seq?: number;
    /**
     * instanceIds of this join request
     */
    instanceIds?: string[];
  };
};

export type OnAndroidInstanceSetSyncListEventResponse = {
  type: 'set_sync_list';
  data: {
    /**
     * 0 success, others failed
     */
    code: number;
    message: string;
    /**
     * Echo of the request seq. Match with consecutive setSyncList / startSync / leaveGroupControl calls.
     */
    seq?: number;
    /**
     * instanceIds of this set_sync_list request (the list that was sent)
     */
    instanceIds?: string[];
  };
};

export type OnAndroidInstanceTouchEventResponse = {
  type: 'touch_event';
  data: {
    finger_id: number;
    /**
     * 0 "touchstart"
     * 1 "touchmove"
     * 2 "touchend"
     * 3 "touchcancel"
     */
    event_type: number;
    /**
     * x
     */
    x: number;
    /**
     * y
     */
    y: number;
    /**
     * width
     */
    width: number;
    /**
     * height
     */
    height: number;
    timestamp: number;
  };
};

/**
 * Push stream
 */
export type StreamPushState = 'NoStreamPushing' | 'PushConnecting' | 'Pushing' | 'PushPaused' | 'PushReConnecting';

export type OnStreamPushStateChangeResponse = {
  stream_push_state: StreamPushState;
};

/**
 * Debug settings
 */
export type DebugSettingParams = {
  /**
   * Whether to print the messages input by the keyboard/mouse.
   */
  showSendKmData?: boolean;
  /**
   * Whether to print the sent ACK messages.
   */
  showSendAckData?: boolean;
  /**
   * Whether to print the sent heartbeat messages.
   */
  showSendHbData?: boolean;
  /**
   *  Whether to print the sent cloud device message
   */
  showSendCloudDeviceData?: boolean;
  /**
   * Whether to print the heartbeat response packet messages.
   */
  showOnHbMessage?: boolean;
  /**
   * Whether to print the keyboard/mouse response messages.
   */
  showOnKmMessage?: boolean;
  /**
   * Whether to print the ACK response packet messages.
   */
  showOnAckMessage?: boolean;
  /**
   * Whether to print the CD response packet messages.
   */
  showOnCdMessage?: boolean;
  /**
   * Whether to print the server response packet messages.
   */
  showOnSvMessage?: boolean;
  /**
   *  Whether to print the cloud device response packet messages.
   */
  showOnCloudDeviceMessage?: boolean;
  /**
   * Whether to print the muxer messages.
   */
  showMuxer?: boolean;
  /**
   * Whether to print all logs of the SDK.
   */
  showLog?: boolean;
  /**
   * Whether to display the WebRTC status on the data panel. You can also press CTRL + ~ to display it.
   */
  showStats?: boolean;
};

/**
 * Mouse events on PC
 */
export type MouseEvent =
  | 'mouseleft'
  | 'mouseright'
  | 'mousemiddle'
  | 'mouseforward'
  | 'mousebackward'
  | 'mousescroll'
  | 'mousemove'
  | 'mousemove_v2'
  | 'mousedeltamove'
  | 'mousedeltamove_v2'
  | 'mousehorizontalscroll';

/**
 * Gamepad events
 */
export type GamePadEvent =
  | 'gamepadconnect'
  | 'gamepaddisconnect'
  | 'gamepadkey'
  | 'axisleft'
  | 'axisright'
  | 'lt'
  | 'rt';

export type KeyBoardEvent = 'keyboard';

/**
 * KM DataChannel data types
 */
type KMMessageType = MouseEvent | GamePadEvent | KeyBoardEvent;

/**
 * The underlying raw data type, which can be used to send mouse, keyboard, and joystick messages.
 */
type RawEventData = {
  type: KMMessageType;
  x?: number;
  y?: number;
  down?: boolean;
  delta?: number;
  key?: number;
  code?: string;
};

/**
 * Microphone parameters, specific values can be set according to requirements.
 * @ignore
 */
export interface MicProfileConstraints extends MediaTrackConstraints {
  sampleRate?: number; // default 44100
  echoCancellation?: ConstrainBoolean; // default true
  noiseSuppression?: ConstrainBoolean; // default true
  autoGainControl?: ConstrainBoolean; // default true
  deviceId?: string; // You can through getDevices interface to get deviceID. The default deviceId depends on system default value.
}

/**
 * Camera parameters, specific values can be set according to requirements.
 * @ignore
 */
export interface CameraProfileConstraints {
  /**
   * default 640, pass null to use the default value
   */
  width?: number | null;
  /**
   * default 480, pass null to use the default value
   */
  height?: number | null;
  frameRate?: number;
  /**
   * @deprecated
   */
  bitrate?: number;
  /**
   * You can through getDevices interface to get deviceID. The default deviceId depends on system default value.
   *
   * Mobile can pass 'user' | 'environment', to use front/rear camera.
   */
  deviceId?: string | 'user' | 'environment';
}

/**
 * Camera resolution type for quick setup
 */
export type CameraProfileType = '120p' | '180p' | '240p' | '360p' | '480p' | '720p' | '1080p';

export type OnImageEventResponse = OnImageEventScreenshotResponse;

export type OnImageEventScreenshotResponse = {
  type: 'screenshot';
  data: {
    instanceId: string;
    url: string;
  }[];
};

/**
 * TCGSDK event types
 */
export type EventTypes =
  | 'InitSuccess'
  | 'ConnectSuccess'
  | 'Disconnected'
  | 'ConnectFailed'
  | 'Event'
  | 'OrientationChange'
  | 'VisibilityChange'
  | 'NetworkChange'
  | 'WebrtcStatusChange'
  | 'GameStartComplete'
  | 'GameStop'
  | 'LoadGameArchive'
  | 'SaveGameArchive'
  | 'InputStatusChange'
  | 'TouchEvent'
  | 'CursorShowStatChange'
  | 'GamepadConnectChange'
  | 'ConfigurationChange'
  | 'RemoteScreenResolutionChange'
  | 'VideoStreamConfigChange'
  | 'DoubleTap'
  | 'StreamPushStateChange'
  | 'DeviceChange'
  | 'GetUserMediaStatusChange'
  | 'MultiPlayerChange'
  // ------------   cloud phone callbacks   --------------
  | 'AndroidInstanceEvent'
  | 'ImageEvent';

export interface EventTypesMap {
  InitSuccess: OnInitSuccessResponse;
  ConnectSuccess: OnConnectSuccessResponse;
  Disconnected: OnDisconnectResponse;
  ConnectFailed: OnConnectFailedResponse;
  Event: OnEventResponse;
  OrientationChange: { type: 'portrait' | 'landscape' };
  VisibilityChange: { status: 'visible' | 'hidden' };
  NetworkChange: OnNetworkChangeResponse;
  WebrtcStatusChange: OnWebrtcStatusChangeResponse;
  GameStartComplete: OnGameStartCompleteResponse;
  GameStop: OnGameStopResponse;
  LoadGameArchive: OnLoadGameArchiveResponse;
  SaveGameArchive: OnSaveGameArchiveResponse;
  InputStatusChange: OnInputStatusChangeResponse;
  TouchEvent: OnTouchEventResponse[];
  CursorShowStatChange: OnCursorShowStatChangeResponse;
  GamepadConnectChange: OnGamepadConnectChangeResponse;
  ConfigurationChange: OnConfigurationChangeResponse;
  RemoteScreenResolutionChange: OnRemoteScreenResolutionChangeResponse;
  VideoStreamConfigChange: { width: number; height: number };
  DoubleTap: OnTouchEventResponse[];
  StreamPushStateChange: OnStreamPushStateChangeResponse;
  DeviceChange: any;
  GetUserMediaStatusChange: {
    code: number;
    msg: 'NotFoundError' | 'NotAllowedError' | string;
    type: 'mic' | 'camera';
    userMedia: MediaStream;
  };
  MultiPlayerChange: OnMultiPlayerChangeResponse;
  // ------------   cloud phone callbacks  --------------
  AndroidInstanceEvent: OnAndroidInstanceEventResponse;
  ImageEvent: OnImageEventResponse;
}

/**
 * TCGSDK InitConfig related configuration.
 */
export interface InitConfig {
  /**
   *  Tencent cloud APPID, Optional
   */
  appid?: number;
  /**
   * Cloud rendering mount point(HTML element ID).
   */
  mount: string;
  /**
   * Whether to insert SDK helper nodes into the mount point. Disabled nodes are omitted from the DOM.
   *
   * video / WebRTC audio are always inserted.
   */
  mountNodes?: {
    /**
     * Websocket streaming audio node `.cloud-gaming-audio-stream-socket`
     *
     * Defaults to false for WebRTC, true for websocket
     */
    websocketAudio?: boolean;
    /**
     * Front-end cursor overlay `#cursor`
     *
     * Required for cursorMode=1 and mobile overlay cursor
     *
     * @default true
     */
    cursor?: boolean;
    /**
     * Hidden input `.tcg-fake-input` for the system IME
     *
     * Required to open the system keyboard on mobile game / cloud phone
     *
     * @default same as mobileGame
     */
    fakeInput?: boolean;
    /**
     * Loading overlay `.progress-bar-container`
     *
     * @default same as showLoading
     */
    loading?: boolean;
    /**
     * Restart link `.restart`
     *
     * @default true
     */
    restart?: boolean;
    /**
     * Stats overlay `.qcloud-stat`
     *
     * Required for `debugSetting.showStats` or CTRL+~
     *
     * @default true
     */
    stats?: boolean;
  };
  /**
   * Streaming config
   *
   * @default 'webrtc'
   */
  streaming?: {
    /**
     *
     */
    mode?: 'webrtc' | 'websocket';
    /**
     * @default H264
     */
    videoCodecList?: string[];
    /**
     * StreamName  'low' | 'mid' | 'high'
     */
    streamName?: 'low' | 'mid' | 'high';
    /**
     * Whether to enable multi-track streaming
     *
     * @default false
     */
    multiTrack?: boolean;
    /**
     * Whether to enable websocket signaling
     *
     * @default false
     */
    shadowSocket?: boolean;
    /**
     * Whether to prune offer SDP, only the specified codecs are preserved.
     *
     * @default false
     */
    pruneOffer?: boolean;
    /**
     * Whether to enable Opus stereo in the offer SDP. Defaults to the browser setting (usually mono).
     *
     * @default false
     */
    opusStereo?: boolean;
  };
  /**
   * Group Control config
   */
  groupControl?: {
    /**
     *  clients
     */
    clients?: {
      /**
       * client label
       */
      label: string;
      /**
       * client mount HTML ID
       */
      mount: string;
    }[];
    /**
     * Screenshot related configuration
     */
    image?: {
      /**
       * Screenshot interval in seconds, default 1
       * @default 1
       */
      interval?: number;
      /**
       * quality 0-100, default 20
       * @default 20
       */
      quality?: number;
    };
  };
  /**
   * Instance access token, gets from cloud API
   */
  accessToken?: {
    token: string;
    accessInfo: string;
  };
  /**
   * Pull streaming profile
   */
  streamProfile?: {
    video_width?: number;
    video_height?: number;
    fps?: number;
    max_bitrate?: number;
    min_bitrate?: number;
    unit?: 'Kbps' | 'Mbps';
  };
  /**
   * User ID
   */
  userId?: string;
  /**
   * Whether to enable mic
   *
   * @default false
   */
  mic?: boolean | MicProfileConstraints;
  /**
   * Whether to enable camera
   *
   * @default false
   */
  camera?: boolean | CameraProfileConstraints | CameraProfileType;
  /**
   * Auto switch local mic
   *
   * true: SDK takeover to handle local mic
   *
   * false: The client chooses whether to switch the microphone on or off, and the SDK callback the microphone status from the android instance.
   *
   * @default true
   */
  autoSwitchMic?: boolean;
  /**
   * Auto switch local camera
   *
   * true: SDK takeover to handle local camera
   *
   * false: The client chooses whether to switch the camera on or off, and the SDK callback the microphone status from the android instance.
   *
   * @default true
   */
  autoSwitchCamera?: boolean;
  /**
   * Enables/Disables the cursor sliding mode. This API is generally used in scenarios where there is an offset between the displayed cursor and the actual touch point.
   *
   * Can not use it on PC
   *
   * @default false
   */
  tabletMode?: boolean;
  /**
   * Mobile Game
   *
   * @default false
   */
  mobileGame?: boolean;
  /**
   *
   * Android instance config
   */
  androidInstance?: {
    /**
     * Automatically rotates on the PC to ensure that the pushstream screen is always positively oriented.
     *
     * @default true
     */
    autoRotateOnPC?: boolean;
  };
  /**
   * @deprecated
   *
   * Whether to enable VPX encoding
   *
   * @default false
   */
  mobileVpx?: boolean;
  /**
   * Cursor mode valid values:
   *
   * mode=0: Fixed cursor image rendered on the page, if the default mouse image is not set, the system mouse will be used.
   *
   * mode=1: Cursor image delivered from the cloud and rendered by the browser page
   *
   * mode=2: (Not recommended) Cursor image rendered on the cloud page. In this case, the locally rendered cursor will be hidden. This mode has the best compatibility but causes a delay in cursor movement.
   *
   *
   * @default 0
   */
  cursorMode?: number;
  /**
   * Whether to enable click any point to fullscreen.
   *
   * @default false
   */
  clickToFullscreen?: boolean;
  /**
   * Whether to enable click any point to play video.
   *
   * @default true
   */
  clickBodyToPlay?: boolean;
  /**
   * User no action threshold, in seconds. Default value 300s, it will callback on onEvent with message `{type: 'idle', data: {times: 1}}`
   *
   * **Instance can be released in the callback by calling TCGSDK.destroy()**
   *
   * @default 300
   */
  idleThreshold?: number;
  /**
   * WebRTC stats / Media stats interval, default 1s
   *
   * @default 1
   */
  statsInterval?: number;
  /**
   * Connection mode
   *
   * SharedSession: Shared session mode
   *
   * ExclusiveSession: Exclusive session mode, will kick other users first
   *
   * @default 'SharedSession'
   */
  sessionMode?: 'SharedSession' | 'ExclusiveSession';
  /**
   * Gamepad config
   */
  gamepad?: {
    /**
     * Whether to enable gamepad. When enabled, the SDK listens for gamepad connections and forwards gamepad events on PC.
     *
     * @default true
     */
    enable?: boolean;
    /**
     * Cloud virtual gamepad type. If not set, it is decided by the cloud.
     *
     * XBOX360: Xbox 360 controller
     *
     * DS4: PlayStation DualShock 4 controller
     */
    type?: 'XBOX360' | 'DS4';
  };
  /**
   * Keep last frame image when destroy. Mac safari/ios webview does not work.
   *
   * @default false
   */
  keepLastFrame?: boolean;
  /**
   * Whether to enable auto reconnect. It will happen when FPS is 0 for 10s or first connect failed.
   *
   * Rule: Attempts every 6 seconds, maximum 10 times
   *
   * @default true
   */
  reconnect?: boolean;
  /**
   * Whether to show loading.
   *
   * @default true
   */
  showLoading?: boolean;
  /**
   * Loading text
   *
   * @default 'Starting cloud rendering'
   */
  loadingText?: string;
  /**
   * Restart button text
   *
   * @default 'Reconnect'
   */
  restartText?: string;
  /**
   * Whether to rotate the entire HTML view. Default value: `false.
   *
   * @default false
   */
  autoRotateContainer?: boolean;
  /**
   * Whether to rotate the `mountPoint` node. Default value: `false`.
   *
   * @default false
   */
  autoRotateMountPoint?: boolean;
  /**
   * When mount point size(width/height) bigger than cloud stream.
   *
   * `true` Stretch video size and fit on short edge.
   *
   * `false` Do not stretch the video, keep the original cloud resolution.
   *
   * @default true
   */
  fullVideoToScreen?: boolean;
  /**
   * Auto focus to video element
   *
   * @default false
   */
  autoFocusVideo?: boolean;
  /**
   * Enables/Disables the debugging mode. If it is enabled, logs will be printed in the console.
   */
  debugSetting?: DebugSettingParams;
  /**
   * 0: Turn off mouse high frequency sampling
   *
   * 1: Open mouse high frequency sampling
   *
   * 2: Open mouse high frequency sampling and send as package
   *
   * 3: Limit the length of the packet, and lose more
   *
   * @default 0
   */
  webDraftLevel?: number;
  /**
   * Force display of mouse
   *
   * @default false
   */
  forceShowCursor?: boolean;
  /**
   * Sets background image for web container, not cloud desktop background image.
   */
  bgImgUrl?: string;
  /**
   * Default does not show cursor.
   *
   * Default cursor image(https/http url)
   *
   * Pass 'dot' to show a 3px blue dot in mobile.
   *
   * @default null
   */
  defaultCursorImgUrl?: string;
  /**
   * CLoud client interaction mode, support mouse or touch
   *
   * @default 'cursor'
   */
  clientInteractMode?: 'cursor' | 'touch';
  /**
   * Whether to hijack Ctrl/Cmd + V. When a user uses the paste feature, the content in the local clipboard will be sent to the cloud directly.
   *
   * **This method is usually used when the cloud input box is focused.**
   *
   * @default true
   */
  enablePaste?: boolean;
  /**
   * Whether to enable cloud computing mouse
   *
   * Could be smoother
   *
   * @default true
   */
  enableMousemoveV2?: boolean;
  /**
   * Initialize Cloud Desktop Resolution
   *
   * **You can use TCGSDK.getPageSize() to get the width and height of the page to adapt resolution (for mobile, you can set the width*2 and height*2 to ensure a clear resolution).**
   *
   * @default null
   */
  remoteDesktopResolution?: {
    width: number;
    height: number;
  };
  /**
   * Whether to enable mouse event on mobile
   *
   * @default true
   */
  enableMouseEventOnMobile?: boolean;
  /**
   * Whether to enable event interception
   *
   * Intercept events such as mouse/keyboard. Send commands to the cloud only for cloud rendering nodes.
   *
   * @default true
   */
  enableEventIntercept?: boolean;
  /**
   *
   * Init success callback
   *
   * CreateSession in this callback.
   *
   * @function
   * @param {Object} response - OnInitSuccess response
   * @param {number} response.code code=-2 The peerConnection is not disconnected, you need to call TCGSDK.destroy() first. code=-1 LocalOffer can noe get H264 encoding. code=0 Success.
   * @param {string} response.msg
   * @param {any} response.description
   *
   */
  onInitSuccess?: (response: OnInitSuccessResponse) => void;
  /**
   * Connect success callback, it will trigger after call `TCGSDK.start()`.
   *
   * We recommend use other API after this callback. Like follow methods:
   *
   * 1. `createCustomDataChannel`
   * 2. Use plugin, lick `new joystick()`.
   * 3. `setRemoteDesktopResolution`
   *
   * @function
   * @param {Object} response - onConnectSuccess response
   * @param {number} response.code  code=0 Success
   * @param {number} response.seat_index - multi player scene
   * @param {string} response.role -multi player scene
   *
   */
  onConnectSuccess?: (response: OnConnectSuccessResponse) => void;
  /**
   * Connect failed callback.
   *
   * Reconnection take longer than two minutes (e.g. connection disconnected/mobile switch to background, reconnection triggered after two minutes)
   * CAR backend will automatically destroy the instance and return code > 0. It is recommended to init + createSession again in this case.
   *
   *
   * @function
   * @param {Object} response - onConnectFail response
   * @param {number} response.code
   *
   * code as follows:
   * | code   | Description                               |
   * | ------ | ----------------------------------------- |
   * | -3     | Retries exceeded, needs to init and createSession                                |
   * | -2     | Auto reconnecting                                  |
   * | -1     | Connect failed, try again alter        |
   * | code > 0 | Proxy error, connect failed, needs to init and createSession     |
   * @param {string} response.msg - message
   *
   */
  onConnectFail?: (response: OnConnectFailedResponse) => void;
  /**
   * Webrtc status callback, it will trigger after call `TCGSDK.start()`.
   *
   * @function
   * @param {Object} response - onWebrtcStatusChange response
   * @param {number} response.code
   *
   * code as follows:
   * | code    | Description                  |
   * | ------- | ---------------------------- |
   * | -2      | Failed to get H264 encoding             |
   * | -1      | Failed to setRemoteDescription    |
   * | 1       | System busy                       |
   * | 2       | Token illegal |
   * | 3       | Insufficient user bandwidth                   |
   * | 4       | Insufficient resources, no resource available           |
   * | 5       | Session failed, need to retry     |
   * | 6       | Incorrect media description information               |
   * | 7       | Launch game failed                  |
   * | 100     | Proxy error                   |
   * | 255     | Device does not support webrtc            |
   * @param {string} response.msg - message
   */
  onWebrtcStatusChange?: (response: OnWebrtcStatusChangeResponse) => void;
  /**
   * User disconnect or kicked from server, it will trigger after call `TCGSDK.start()`.
   *
   * Heartbeat (HB) response `code=1` is delivered here as kick_out (user repeated connection).
   *
   * if sets init param `reconnect: true`, this callback will also be trigger, You can judge whether the page needs to be refreshed according to the corresponding code.
   *
   * @function
   * @param {Object} response - onDisconnect response
   * @param {number} response.code
   *
   * code as follows:
   * | code    | Description                                                     |
   * | ------- | --------------------------------------------------------------- |
   * | -2      | -2 Create offer failed, need to init and createSession                    |
   * | -1      | Need to reconnect, when fps is 0 for 10s, can not receive stream, connection timeout or ice disconnected. |
   * | 0       | Server close                                                         |
   * | 1       | User repeated connection (kick_out, HB response code=1)                                                      |
   * | 2       | The user's heartbeat times out, the webrtc server actively disconnects, and this message may be lost   |
   * @param {string} response.msg - message
   */
  onDisconnect?: (response: OnDisconnectResponse) => void;
  /**
   * Network status change callback
   *
   * @function
   * @param {Object} response - onNetworkChange response
   * @param {('idle'|'noflow'|'noflowcenter'|'stats'|'jitter'|'openurl'|'latency')} response.status
   * @param {number} response.times
   * @param {WebrtcStats} response.stats
   * @param {Object} response.data
   * @param {number} response.data.code
   * @param {(number | string)} response.data.value
   * @param {string} response.data.message
   * @param {number} response.data.begin
   * @param {number} response.data.finish
   *
   */
  onNetworkChange?: (response: OnNetworkChangeResponse) => void;
  /**
   * Touch event callback, it will trigger after call `TCGSDK.start()`.
   *
   * Response is OnTouchEventResponse[], Corresponds to the number of touch points on the current screen, multi-finger operation can be judged according to the length of the array.
   *
   * @function
   * @param {Object[]} response - onTouchEvent response
   * @param {number} response.id - ID
   * @param {TouchType} response.type - Touch Type valid values: `touchstart`, `touchmove`, `touchend`, `touchcancel`.
   * @param {number} response.x - The X coordinate of the video view
   * @param {number} response.y - The Y coordinate of the video view
   * @param {number} response.pageX - The X coordinate of the page
   * @param {number} response.pageY - The Y coordinate of the page
   * @param {number} response.movementX - The delta movement of X coordinate
   * @param {number} response.movementY - The delta movement of Y coordinate
   *
   * @example
   * onTouchEvent: async (res) => {
   *   // console.log('onTouchEvent', res);
   *   // Single finger
   *   if (res.length === 1) {
   *     const [{ id, type, pageX, pageY }] = res;
   *     // console.log('onTouchEvent', id, type, pageX, pageY);
   *     TCGSDK.mouseMove(id, type, pageX, pageY);
   *     if (type === 'touchstart') {
   *       TCGSDK.sendMouseEvent({ type: 'mouseleft', down: true });
   *     }
   *     if (type === 'touchend' || type === 'touchcancel') {
   *       TCGSDK.sendMouseEvent({ type: 'mouseleft', down: false });
   *     }
   *   }
   *   // Multi-finger, simulate the mouse wheel event of the PC
   *   if (res.length === 2) {
   *     const [{ pageX: oneX, pageY: oneY, type: oneType }, { pageX: twoX, pageY: twoY, type: twoType }] = res;
   *
   *     const currentX = Math.ceil(Math.abs(oneX - twoX));
   *     const currentY = Math.ceil(Math.abs(oneY - twoY));
   *     // lastX, lastY, can be defined globally, like: let lastX = null, lastY = null
   *     lastX || (lastX = currentX);
   *     lastY || (lastY = currentY);
   *
   *     if (lastX && currentX - lastX < 0 && lastY && currentY - lastY < 0) {
   *       TCGSDK.sendMouseEvent({ type: 'mousescroll', delta: 1 });
   *       lastX = currentX;
   *       lastY = currentY;
   *     }
   *
   *     if (lastX && currentX - lastX > 0 && lastY && currentY - lastY > 0) {
   *       TCGSDK.sendMouseEvent({ type: 'mousescroll', delta: -1 });
   *       lastX = currentX;
   *       lastY = currentY;
   *     }
   *
   *     // Sends a mouse up action after two fingers are touchend or touchcancel
   *     if (
   *       oneType === 'touchend' ||
   *       oneType === 'touchcancel' ||
   *       twoType === 'touchend' ||
   *       twoType === 'touchcancel'
   *     ) {
   *       TCGSDK.sendMouseEvent({ type: 'mouseleft', down: false });
   *     }
   *   }
   * }
   */
  onTouchEvent?: (response: OnTouchEventResponse[]) => void;
  /**
   * Only for mobile, double tao callback(same as onTouchEvent)
   * @function
   */
  onDoubleTap?: (response: OnTouchEventResponse[]) => void;
  /**
   * Game start success callback
   *
   * @function
   * @param {Object} response - onGameStartComplete response
   * @param {string} response.request_id
   * @param {string} response.user_id - user_id
   * @param {string} response.game_id - game_id
   * @param {number} response.status - 0 success; 1 failed
   *
   */
  onGameStartComplete?: (response: OnGameStartCompleteResponse) => void;
  /**
   * Game stop callback
   *
   * @function
   * @param {Object} response - onGameStop response
   * @param {string} response.user_id - user_id
   * @param {string} response.game_name - game_name
   * @param {number} response.timestamp - timestamp
   * @param {string} response.message - message
   */
  onGameStop?: (response: OnGameStopResponse) => void;
  /**
   * Game archive loading callback, will continue to call back size
   *
   * @function
   * @param {Object} response - onLoadGameArchive response
   * @param {string} response.user_id - user_id
   * @param {string} response.game_id - game_id
   * @param {string} response.name - Archive filename
   * @param {string} response.url - Archive download url
   * @param {number} response.status - 0: load success 1: load failed 2: verify failed 3: unzip failed 4: other errors 5: downloading
   * @param {('Auto'|'Normal')} response.save_type - 'Auto' or 'Normal'
   * @param {string} response.category_id
   * @param {number} response.archive_size - archive_size
   * @param {number} response.loaded_size
   */
  onLoadGameArchive?: (response: OnLoadGameArchiveResponse) => void;
  /**
   * Game save archive callback
   *
   * @function
   * @param {Object} response - onLoadGameArchive response
   * @param {string} response.user_id - user_id
   * @param {string} response.game_id - game_id
   * @param {string} response.name - Archive filename
   * @param {string} response.md5 - md5
   * @param {number} response.status - 0: success 1: failed 2: zip failed 3: other errors 4: uploading
   * @param {('Auto'|'Normal')} response.save_type - 'Auto' or 'Normal'
   * @param {string} response.category_id
   * @param {number} response.archive_size - archive_size
   * @param {number} response.saved_size
   *
   */
  onSaveGameArchive?: (response: OnSaveGameArchiveResponse) => void;
  /**
   * When the cloud input state changes, it will be triggered, You can judge whether the input box is focused.
   *
   * This callback might be called twice, once when the mouseleft clicks down, and once when the mouseleft clicks up.
   *
   * @function
   * @param {Object} response - onInputStatusChange response
   * @param {('normal_input' | 'unfocused')} response.field_type - unfocused, normal_input
   * @param {('disabled' | 'enabled')} response.status
   */
  onInputStatusChange?: (response: OnInputStatusChangeResponse) => void;
  /**
   * Gamepad connection status callback
   *
   * @function
   * @param {Object} response - onGamepadConnectChange response
   * @param {('gamepadconnect'|'gamepaddisconnect')} response.status - status
   * @param {number} response.index
   * @param {Gamepad} response.gamepad - Gamepad API interface
   *
   */
  onGamepadConnectChange?: (response: OnGamepadConnectChangeResponse) => void;
  /**
   * Cursor show/hide, only trigger when status changed.
   *
   * @function
   * @param {Object} response - onCursorShowStatChange response
   * @param {boolean} response.oldStatus
   * @param {boolean} response.newStatus
   */
  onCursorShowStatChange?: (response: OnCursorShowStatChangeResponse) => void;
  /**
   * Orientation change callback.
   *
   * @function
   * @param {Object} response - onOrientationChange response
   * @param {('portrait' | 'landscape')} response.type - current screen status
   */
  onOrientationChange?: (response: { type: 'portrait' | 'landscape' }) => void;
  /**
   * Page visibility changes.
   *
   * @function
   * @param {Object} response - onVisibilityChange response
   * @param {('visible' | 'hidden')} response.status
   */
  onVisibilityChange?: (response: { status: 'visible' | 'hidden' }) => void;
  /**
   * Cloud config changed, only trigger when status changed.
   *
   * @function
   * @param {Object} response - onConfigurationChange response
   * @param {number} response.width
   * @param {number} response.height
   * @param {('landscape'|'portrait')} response.orientation - orientation
   * @param {('0_degree' | '90_degree' | '180_degree' | '270_degree')} response.degree - remote instance degree
   * @param {(0 | 90 | 180 | 270)} response.deg - web page degree(need to rotate this degree to fit container)
   */
  onConfigurationChange?: (response: OnConfigurationChangeResponse) => void;
  /**
   * Cloud screen resolution changed.
   *
   * @function
   * @param {Object} response - onRemoteScreenResolutionChange response
   * @param {number} response.width
   * @param {number} response.height
   * @param {number} response.top
   * @param {number} response.left
   */
  onRemoteScreenResolutionChange?: (response: OnRemoteScreenResolutionChangeResponse) => void;
  /**
   * Video stream resolution changed.
   *
   * The difference between onRemoteScreenResolutionChange and onRemoteScreenResolutionChange is that the former is the resolution of the cloud screen/application, and the latter is the resolution of the stream decoded.
   *
   * There may be a case where the screen/application resolution is set to 1280*720, but the resolution of the push stream is 1920*1080.
   *
   * @function
   * @param {Object} response - onVideoStreamConfigChange response
   * @param {number} response.width
   * @param {number} response.height
   */
  onVideoStreamConfigChange?: (response: { width: number; height: number }) => void;
  /**
   * Connected devices have changed and can be get by `navigator.mediaDevices.enumerateDevices()`.
   * @function
   */
  onDeviceChange?: (response: any) => void;
  /**
   * User media callback
   *
   * @function
   * @param {Object} response - onGetUserMediaStatusChange response
   * @param {number} response.code - 0 Success; 1 NotFoundError; 2 NotAllowedError; 3 OverconstrainedError
   * @param {string} response.msg - 'NotFoundError' | 'NotAllowedError' | string;
   * @param {MediaStream} response.userMedia - userMedia
   */
  onGetUserMediaStatusChange?: ({
    code,
    msg,
    type,
    userMedia,
  }: {
    code: number;
    msg: 'NotFoundError' | 'NotAllowedError' | string;
    type: 'mic' | 'camera';
    userMedia: MediaStream;
  }) => void;
  /**
   * Event callback
   *
   * It is mainly used to callback whether the autoplay is successful or not.
   *
   * @function
   * @param {Object} response - onEvent response
   * @param {string} response.type - Event types: 'autoplay' | 'first_frame_received' | 'first_frame' | 'control_ready' | 'video_state' | 'audio_state' | 'idle' | 'noflow' | 'noflowcenter' |  'openurl' | 'pointerlockerror' | 'readclipboarderror' | 'webrtc_stats' | 'media_stats' | 'latency'
   * @param {Object} [response.data] - The data may be different for different types, refer to the following table
   *
   * Reference table
   * | type    | data                                                     |
   * | ------- | --------------------------------------------------------------- |
   * | autoplay   | Object<{code: number; message: string; mediaType: 'video' | 'audio'}> <table><tr><th>code</th><th>0 success -1 failed</th></tr><tr><td>message</td><td>string</td></tr><tr><td>mediaType</td><td>'video' | 'audio'</td></tr></table> |
   * | first_frame_received   | - |
   * | control_ready   | Object<{duration: number}> <table><tr><th>duration</th><th>Time cost of the control channel (ack dataChannel) being ready, calculated from access</th></tr></table> |
   * | first_frame   | Object<{duration: number}> <table><tr><th>duration</th><th>First frame callback time, calculated from access</th></tr><tr><th>width</th><th>Video width</th></tr><tr><th>height</th><th>Video height</th></tr></table> |
   * | video_state      | Object<{code: number; message: string;}> <table><tr><th>code</th><th>0 playing 1 pause 2 ended</th></tr><tr><td>message</td><td>string</td></tr></table> |
   * | audio_state      | Object<{code: number; message: string;}> <table><tr><th>code</th><th>0 playing 1 pause 2 ended</th></tr><tr><td>message</td><td>string</td></tr></table> |
   * | idle      | Object<{times: number;}> <table><tr><th>times</th><th>number</th></tr></table> |
   * | noflow      | - |
   * | noflowcenter      | - |
   * | openurl      | Object<{value: string;}> <table><tr><th>value</th><th>string</th></tr></table> |
   * | pointerlockerror      | - |
   * | readclipboarderror      | Object<{message?: string;}> <table><tr><th>message</th><th>string</th></tr></table> |
   * | webrtc_stats      | Object<> <table><tr><th>bit_rate</th><th>number</th><th>Bit rate received by the client, unit: Mbps</th></tr><tr><th>cpu</th><th>number</th><th>Cloud CPU usage, unit: percentage</th></tr><tr><th>gpu</th><th>string</th><th>Cloud GPU usage, unit: percentage</th></tr><tr><th>delay</th><th>number</th><th>The delay from the client receiving the image frame to the decoding display, unit: ms, iOS may not receive</th></tr><tr><th>fps</th><th>number</th><th>Client display frame rate</th></tr><tr><th>load_cost_time</th><th>number</th><th>Cloud loading time, unit: ms</th></tr><tr><th>nack</th><th>number</th><th>Client retransmission count</th></tr><tr><th>packet_lost</th><th>number</th><th>Client packet loss count</th></tr><tr><th>packet_received</th><th>number</th><th>Total packets received by the client</th></tr><tr><th>rtt</th><th>number</th><th>Client to cloud, network packet round-trip time</th></tr><tr><th>timestamp</th><th>number</th><th>Timestamp of this data callback, unit: ms</th></tr> <tr><th>first_frame_cost_time</th><th>number</th><th>First frame time cost</th></tr> <tr><th>api_cost_time</th><th>number</th><th>API time cost</th></tr> </table> |
   * | media_stats      | Object<{video: Object<>; audio: Object<>}> <table><tr><td>videoStats</td><td></td><td></td></tr> <tr><td>fps</td><td>number</td><td>FPS</td></tr> <tr><td>rtt</td><td>number</td><td>Data channel network latency</td></tr> <tr><td>raw_rtt</td><td>number</td><td>webrtc stun rtt</td></tr>  <tr><td>edge_rtt</td><td>number</td><td>SFU edge node rtt</td></tr> <tr><td>bit_rate</td><td>number</td><td>Bit rate, unit: Mbps</td></tr><tr><td>packet_lost</td><td>number</td><td>Packet loss count</td></tr><tr><td>packet_received</td><td>number</td><td>Total packets received</td></tr><tr><td>packet_loss_rate</td><td>number</td><td>Packet loss rate</td></tr><tr><td>nack</td><td>number</td><td>Retransmission count</td></tr><tr><td>jitter_buffer</td><td>number</td><td>Jitter buffer delay</td></tr><tr><td>width</td><td>number</td><td>Width</td></tr><tr><td>height</td><td>number</td><td>Height</td></tr><tr><td>codec</td><td>string</td><td>Codec format</td></tr><tr><td>audioStats</td><td></td><td></td></tr><tr><td>sample_rate</td><td>number</td><td>Sample rate</td></tr><tr><td>channels</td><td>number</td><td>Audio channels</td></tr><tr><td>bit_rate</td><td>number</td><td>Bit rate, unit: Mbps</td></tr><tr><td>packet_lost</td><td>number</td><td>Packet loss count</td></tr><tr><td>packet_received</td><td>number</td><td>Total packets received</td></tr><tr><td>packet_loss_rate</td><td>number</td><td>Packet loss rate</td></tr><tr><td>nack</td><td>number</td><td>Retransmission count</td></tr><tr><td>jitter_buffer</td><td>number</td><td>Jitter buffer delay</td></tr><tr><td>concealed_samples</td><td>number</td><td>Total concealed samples (PLC)</td></tr><tr><td>concealment_events</td><td>number</td><td>Cumulative concealment events (PLC)</td></tr><tr><td>codec</td><td>string</td><td>Codec format</td></tr></table> |
   * | latency      | Object<{value: number; message: string;}> <table><tr><th>value</th><th>value=0 NETWORK_NORMAL <br />value=1 NETWORK_CONGESTION <br />value=2 NACK_RISING <br />value=3 HIGH_DELAY <br />value=4 NETWORK_JITTER </th></tr><tr><td>message</td><td>string</td></tr></table> |
   * | ice_state    | Object<{value: string;}> <table><tr><th>value</th><th>connected / disconnected</th></tr></table> |
   * | token_not_found    | Object<{instance_ids: string[];}> <table><tr><th>instance_ids</th><th>string[]</th></tr></table> |
   * | mic_status    | Object<{status: string;}> <table><tr><th>status</th><th>open / close</th></tr></table> |
   * | camera_status    | Object<{status: 'open_back' | 'open_front' | 'close'; width？: number; height: number;}> <table><tr><th>status</th><th> 'open_back' | 'open_front' | 'close' </th></tr><tr><td>width</td><td>number</td></tr><tr><td>height</td><td>number</td></tr></table> |
   * | kick_out    | Object<{instance_id: string; message: string;}> <table><tr><th>instance_id</th><th>string kicked instance ID</th></tr><tr><td>message</td><td>string</td></tr></table> |
   *
   *
   */
  onEvent?: (response: OnEventResponse) => void;
  /**
   * @function
   * @param {Object} response - onStreamPushStateChange response
   * @param {string} response.stream_push_state - Push state 'NoStreamPushing' | 'PushConnecting' | 'Pushing' | 'PushPaused' | 'PushReConnecting';
   */
  onStreamPushStateChange?: (response: OnStreamPushStateChangeResponse) => void;
  /**
   * **Multi-player cloud game**
   *
   * @function
   * @param {Object} response - onMultiPlayerChange response
   * @param {Object} response.user_state
   * @param {('offline' | 'online')} response.user_state.state - user state
   * @param {string} response.user_state.user_id
   * @param {Object} response.seats_info
   * @param {Object[]} response.seats_info.players
   * @param {string} response.seats_info.players.name
   * @param {number} response.seats_info.players.seat_index
   * @param {number} response.seats_info.players.mic_status - 0 host forbid mic 1 close mic(self) 2 open mic
   * @param {Object[]} response.seats_info.viewers
   * @param {string} response.seats_info.viewers.name
   * @param {number} response.seats_info.viewers.seat_index
   * @param {number} response.seats_info.viewers.mic_status - 0 host forbid mic 1 close mic(self) 2 open mic
   * @param {Object} response.submit_seat_change - Only host can receive this message
   * @param {string} response.submit_seat_change.user_id
   * @param {('viewer' | 'player')} response.submit_seat_change.to_role
   * @param {number} response.submit_seat_change.seat_index - to seta index
   *
   */
  onMultiPlayerChange?: (response: OnMultiPlayerChangeResponse) => void;
  // -------------- Cloud Phone callbacks ------------
  /**
   *
   * Cloud Phone Events
   *
   * @function
   * @param {Object} response - onAndroidInstanceEvent response
   * @param {string} response.type - Event types: 'trans_message' | 'system_usage' | 'clipboard_event' | 'notification_event'
   * @param {Object} response.data - Event data, different types may have different data, refer to the table below
   *
   *
   * Table
   * | type    | data                                                     |
   * | ------- | --------------------------------------------------------------- |
   * | trans_message   | Object<{msg: string; package_name: string;}> |
   * | system_usage    | Object<{cpu_usage: number; mem_usage: number; gpu_usage: number;}> |
   * | clipboard_event | Object<{text: string; writeText?: boolean}> <table><tr><th>text</th><th>string</th></tr><tr><th>writeText</th><th>boolean Whether written to clipboard</th></tr></table> |
   * | notification_event    | Object<{package_name: string; title: string; text: string;}> |
   * | system_status    | Object<{ nav_visible: boolean; music_volume: number;}> |
   * | distribute_progress_event    | Object<{ state: 'SUCCESS' | 'UNSUPPORTED' | 'BUSY' | 'FAIL'; package_name: string;}> |
   * | join    | Object<{code: number; message: string; seq?: number; instanceIds?: string[]}> seq matches this request; instanceIds is the joined list |
   * | set_sync_list    | Object<{code: number; message: string; seq?: number; instanceIds?: string[]}> seq matches this request; instanceIds is the sync list that was sent |
   * | touch_event    | Object<{finger_id: number; event_type: number; x: number; y: number; width: number; height: number; timestamp: number;}> <table><tr><th>finger_id</th><th> - </th></tr><tr><th>event_type</th><th> 0 "touchstart", 1 "touchmove", 2 "touchend", 3 "touchcancel" </th></tr><tr><th>x</th><th>  x </th></tr><tr><th>y</th><th>  y </th></tr><tr><th>width</th><th>  width </th></tr><tr><th>height</th><th>  height </th></tr><tr><th>timestamp</th><th> - </th></tr></table>|
   *
   */
  onAndroidInstanceEvent?: (response: OnAndroidInstanceEventResponse) => void;
  /**
   *
   * After connecting success, the screenshot will be taken every `image.interval` milliseconds, and the screenshot will be returned through `onImageEvent`.
   *
   * @function
   * @param {Object} response - onImageEvent response
   * @param {'screenshot'} response.type  - Event types: 'screenshot'
   * @param {Object} response.data - screenshot type: [{instanceId: string, url: string}]
   *
   */
  onImageEvent?: (response: OnImageEventResponse) => void;
  /**
   * Log callback, same as `setLogHandler`
   *
   * @function
   * @param {string} response
   */
  onLog?: (response: string) => void;
}

/**
 * The TCG(Tencent Cloud Gaming) JavaScript SDK (TCGSDK) is used to develop PaaS cloud rendering applications. It adopts configuration and callback registration methods, and provides mouse/keyboard, audio/video, and game process control APIs as detailed below.
 *
 * @class
 */
export class CloudGamingWebSDK {
  constructor();
  // -------------- Cloud Rendering Lifecycle APIs ------------
  /**
   * @param {InitConfig} config
   * The entry file of TCGSDK. We recommend you call other TCGSDK methods in the `onInitSuccess` or `onConnectSuccess` callback function in `init`.
   */
  init(config?: InitConfig): void;
  /**
   * Gets the initialization parameter
   * {@link InitConfig}
   */
  getInitOptions(): InitConfig;
  /**
   * Cloud Phone / Cloud Phone android instance
   */
  getAndroidInstance(): AndroidInstance;
  /**
   * **Gets the client session information.**
   *
   * `ClientSession` is available during each lifecycle of `init`. After the connection is destroyed, `init` needs to be called again to get the latest `ClientSession`.
   *
   * @example
   * const clientSession = TCGSDK.getClientSession();
   *
   */
  getClientSession(): string;
  /**
   * Starts cloud rendering.
   * @param {string} serverSession The `ServerSession` returned after the `CreateSession` API is called.
   *
   * No return value if accepted; connection result goes to `onConnectSuccess` / `onConnectFail`.
   * If the SDK is already destroyed, returns `{ code, msg }` synchronously and does **not** fire `onConnectFail`.
   *
   * Pair of `onInitSuccess` code=-2 (peerConnection still alive, call `destroy` before `init`):
   * `start` code=-8 means already destroyed; reconnect with a full lifecycle.
   *
   * @returns {Object | void}
   * | code | Description |
   * | ---- | ----------- |
   * | -8   | SDK already destroyed. Reconnect with `init` → `getClientSession` → CreateSession → `start` |
   *
   * @example
   * const ret = TCGSDK.start(serverSession);
   * if (ret?.code === -8) {
   *   // Instance already destroyed; call init → getClientSession → CreateSession → start
   * }
   *
   */
  start(serverSession: string): { code: number; msg: string } | void;
  /**
   * accessToken
   *
   * @param {Object} params
   * @param {string} params.accessInfo
   * @param {string} params.token
   *
   * @example
   * TCGSDK.setAccessToken({accessInfo: 'xxx', token: 'xxx'});
   *
   */
  setAccessToken({ accessInfo, token }: { accessInfo: string; token: string }): void;
  /**
   * Access Cloud Rendering/Cloud Phone, you need to pass in accessToken in init or call setAccessToken
   *
   * @param {Object} params
   * @param {string} [params.instanceId] - Instance Id, single control
   * @param {string} [params.instanceIds] - Instance Ids, group control
   * @param {boolean} [params.groupControl] - groupControl flag, default id false
   * @param {boolean} [params.multiTrack] - multiTrack flag, default false
   *
   * @example
   * TCGSDK.access({instanceId: 'cai-xxxx-xxxx'});
   *
   */
  access({
    instanceId,
    instanceIds,
    groupControl,
    multiTrack,
  }: {
    instanceId?: string;
    instanceIds?: string[];
    groupControl?: boolean;
    multiTrack?: boolean;
  }): void;
  /**
   * Stops cloud rendering immediately.
   *
   * This API is used to stop the service on the frontend, i.e., to clear the current connection (peerConnection). The cloud will release resources automatically after detecting that there are no heartbeats.
   *
   * To immediately release cloud resources, call the [StopGame](https://cloud.tencent.com/document/product/1162/40739) API for GS, or call the [DestroySession](https://cloud.tencent.com/document/product/1547/72812) API for CAR.
   *
   * @param {Object} [params]
   * @param {number} [params.code=0]
   * @param {string} [params.message='']
   *
   * @example
   * TCGSDK.destroy();
   *
   */
  destroy(params?: { message?: string; code?: number }): void;
  /**
   * Reconnects to the service. You can set the `_init reconnect_ ` parameter to make the SDK automatically call this API. You can also actively call this API based on the callback code of `onDisconnect` and your actual business scenario.
   *
   * Rule: Attempts every 5 seconds, maximum 5 times
   *
   * @example
   * TCGSDK.reconnect();
   *
   */
  reconnect(): void;
  /**
   * Creates a Shadow Socket connection
   *
   * @param {Object} [params]
   * @param {string} params.token - Access token
   * @param {string} [params.url] - Shadow Socket service URL
   *
   * @example
   * TCGSDK.createShadowSocket({ token: 'xxx', url: 'wss://xxx' });
   */
  createShadowSocket({ token, url }: { token: string; url?: string }): Promise<{
    code: number;
    message: string;
  }>;
  // -------------- Events ------------
  /**
   *
   * Listening to event callbacks is the same as the callbacks in init.
   *
   * @param {EventTypes} type - event type
   * @param {Function} handler - callback function response data
   *
   */
  on<T extends EventTypes>(type: T, handler: (data: EventTypesMap[T]) => void): void;
  // -------------- base interfaces ------------
  /**
   * Queries whether the current solution is a mobile game solution.
   *
   * @example
   * TCGSDK.getIsMobileGame();
   *
   */
  getIsMobileGame(): boolean;
  /**
   * Adjusts the video position.
   *
   * The entire view will be displayed at the aspect ratio of the cloud resolution, with the short side fully displayed and the long side scaled proportionally. If the display is not as expected, you can call this API to adjust the view or use the CSS style to directly hack the view.
   *
   * @example
   * TCGSDK.reshapeWindow();
   *
   */
  reshapeWindow(): void;
  /**
   * Sets the background image of the cloud rendering page.
   *
   * Note that the background image set here is for the frontend container but not the cloud. The cloud background is set through `createSession` interface.
   * @param {string} url The background image.
   */
  setPageBackground(url: string): void;
  /**
   * Sets whether to enable the full screen mode.
   *
   * @param {boolean} fullscreen Whether the full screen mode is enabled.
   * @param {HTMLElement} element The node to be manipulated.
   *
   * @example
   * TCGSDK.setFullscreen(true, html);
   */
  setFullscreen(fullscreen: boolean, element?: HTMLElement): Promise<void>;
  /**
   * Queries whether the full screen mode is enabled.
   */
  getFullscreen(): boolean;
  /**
   * Queries page orientation.
   */
  getPageOrientation(): 'portrait' | 'landscape';
  /**
   *
   * ** Available after calling TCGSDK.start() **
   */
  getRequestId(): string;
  // -------------- Game Process Related APIs ------------
  /**
   * Restarts the currently running game process.
   */
  gameRestart(): void;
  /**
   * Pauses the currently streaming.
   *
   * *Default audio/video pause at the same time, if media type is not passed*
   *
   * @param {Object} param
   * @param {'audio' | 'video'} param.media - media type
   *
   * @example
   * TCGSDK.gamePause({media: 'video'});
   */
  gamePause({ media }?: { media: 'audio' | 'video' }): void;
  /**
   * Resumes the currently streaming.
   *
   * *Default audio/video resumes at the same time, if media type is not passed*
   *
   * @param {Object} param
   * @param {'audio' | 'video'} param.media - media type
   *
   * @example
   * TCGSDK.gameResume({media: 'video'});
   */
  gameResume({ media }?: { media: 'audio' | 'video' }): void;
  /**
   * Quickly sends content when the input box is focused.
   *
   * @param {string} content The content to be sent.
   * @example
   * TCGSDK.sendText('abc');
   */
  sendText(content: string, callback?: Function): void;
  /**
   * Sets the interaction mode of the cloud application, which can also be set through _InitConfig clientInteractMode_.
   *
   * @param { string } mode='cursor' - Valid values: 'cursor': Mouse input; 'touch': Touch input.This feature requires support by the cloud application.
   * @example
   * TCGSDK.setClientInteractMode('cursor');
   */
  setClientInteractMode(mode: 'cursor' | 'touch'): void;
  /**
   * @async
   *
   * @description Sets the resolution width and height of the cloud desktop.
   *
   * We recommend you call this API in **onConnectSuccess**.
   *
   * Cloud applications can be roughly divided into the following four modes
   * 1. Window with borders - the application has a border, similar to a folder browser window, you can see the desktop while opening the application
   * 2. Window without borders - the application has no borders, the application resolution is smaller than the desktop resolution, and the status bar such as the title bar cannot be seen. When the application is opened, the desktop can be seen at the same time
   * 3. Fullscreen without borders - the application has no borders and the application resolution is equal to the desktop resolution, and the desktop is completely blocked by the application.
   * 4. Exclusive fullscreen - the application exclusively occupies the fullscreen, and the display resolution is controlled by the application. At this time, forcibly modifying the desktop resolution may cause the application to crash
   *
   * *How to distinguish Fullscreen without borders and Exclusive fullscreen?*
   *
   * Pressing alt-tab to switch windows of a Fullscreen without borders application will not cause the display to flicker, and an Exclusive fullscreen application will have a flickering phenomenon
   *
   * All the above four modes can use this interface except 4 (Exclusive fullscreen) mode
   *
   * @param {Object} param
   * @param {number} param.width - The cloud desktop width.
   * @param {number} param.height - The cloud desktop height.
   *
   * @example
   * TCGSDK.setRemoteDesktopResolution({width: 1920, height: 1080});
   *
   * @returns {Promise<{code: 0 | 1}>} The Promise object. Valid values: 0 (success), 1 (failure).
   */
  setRemoteDesktopResolution({ width, height }: { width: number; height: number }): Promise<{
    code: number; // 0 | 1
  }>;
  /**
   * Gets the resolution of the specified video stream.
   *
   * @returns {Object} Object {width: number; height: number}
   * @example
   * const {width, height} = TCGSDK.getRemoteStreamResolution();
   */
  getRemoteStreamResolution(): { width: number; height: number };
  /**
   * Gets screenshot from the video stream.
   *
   * @param {Object} param
   * @param {string} [param.name] - default `tcgsdk-${+new Date()}`
   * @param {number} [param.width] - Screenshot width, default is steaming width
   * @param {number} [param.height] - Screenshot height, default is steaming height
   *
   * @example
   * TCGSDK.screenShot({name: 'abc123', width: 720, height: 1280});
   */
  screenShot({ name, width, height }: { name?: string; width?: number; height?: number }): void;
  // -------------- DataChannel/Media interfaces ------------
  /**
   * @async
   *
   * @description Creates a custom `dataChannel`. We recommend you use this API in the `onConnectSuccess` callback. Specific request parameters are as follows:
   *
   * **We recommend you call this API in `onConnectSuccess`.**
   *
   * **FAQs**
   * - The dataChannel has been created, web sends data successfully, but can not receive data back from the cloud application.
   *
   *    1. The dataChannel has been created，but maybe the cloud application isn't fully launched at this point. Web can send customized data via timeout/interval/polling etc, ensure that cloud application receives the customized data sent by the web properly after lunched successfully. As long as the dataChannel has been created successfully, the data can be sent successfully.
   *    2. If you receive cloud application data in the onMessage callback, you can unpoll and send the data normally.
   *
   * - Types of data that can be sent and received
   *
   *    The interface supports String and ArrayBuffer
   *
   * - Is there a limit to the packet transmission size?
   *
   *    The service has no limitation on the size of the packet for transmission, but the maximum packet length of UDP is 64KB, and it is recommended that the packet size should be less than MTU 1500. If the packet is too large, it is recommended that it be transmitted in the form of a sub-packet.
   *
   * @param {Object} param
   * @param {number} param.destPort - The target port, the recommended port range is 10000-20000.
   * @param {number} [param.maxPacketLifeTime] - maxPacketLifeTime unit millisecond * maxPacketLifeTime and maxRetransmits can not exist at the same time. *
   * @param {number} [param.maxRetransmits] - * maxPacketLifeTime and maxRetransmits can not exist at the same time. *
   * @param {string} [param.protocol='text'] - 'text' | 'binary', for data type from server (response from onMessage)
   * @param {string} [param.type=''] - '' | 'android'，default type '' string will pass through the data in the sendMessage, type 'android'  will decorate the data in sendMessage, similar to the format {user_id: 'xxx', data: any}, type 'android_broadcast' will decorate the data in sendMessage and broadcast to other instances.
   * @param {Function} param.onMessage - The callback function for message receipt by `dataChannel`.
   *
   * @returns Promise object.
   * | Name          | Type                | Description                 |
   * | ------------- | ------------------- | --------------------------- |
   * | code          | number              | `0`: Success; `1`: Failed to create the `ack` data channel. Try again. `2`: The data channel already exists. |
   * | msg           | string              | The callback function for message receipt by `dataChannel`. |
   * | sendMessage   | (message: string \| Blob \| ArrayBuffer \| ArrayBufferView) => void;  | The method for sending messages, which will pass through data to the data channel of `peerConnection`. The `message` parameter supports all data types of `RTCDataChannel`. |
   *
   * @example
   * let timer = null;
   *
   * const { sendMessage, code } = await TCGSDK.createCustomDataChannel({
   *   destPort: 10005,
   *   onMessage: (res) => {
   *     console.log('CustomDataChannel onMessage', res);
   *
   *     // If you receive cloud application data in the onMessage callback, you can unpoll and send the data normally.
   *     // clearInterval(timer)
   *   },
   * });
   *
   * // The code of 0 means that the dataChannel has been created. but maybe the cloud application isn't fully launched at this point. Web can send customized data via timeout/interval/polling etc, ensure that cloud application receives the customized data sent by the we properly after lunched successfully.
   * if (code === 0) {
   *   // Send a customized message
   *   sendMessage('abc123');
   *
   *   // timer = setInterval(() => {
   *   //   sendMessage('abc123');
   *   // }, 5000);
   * }
   *
   * if (code === 1) {
   *   // Recreate the data channel
   * }
   *
   */
  createCustomDataChannel({
    destPort,
    onMessage,
    maxPacketLifeTime,
    maxRetransmits,
    protocol,
    type,
  }: {
    destPort: number;
    onMessage: (res: any) => void;
    maxRetransmits?: number;
    maxPacketLifeTime?: number;
    protocol?: 'text' | 'binary';
    type?: '' | 'android' | 'android_broadcast';
  }): Promise<{
    code: number; // `0`: Success; `1`: Failed to create the `ack` data channel. Try again.
    msg: string;
    // The method for sending messages, which will pass through data to the data channel of `peerConnection`. The `message` parameter supports all data types of `RTCDataChannel`.
    sendMessage: (message: string | Blob | ArrayBuffer | ArrayBufferView) => void;
  }>;
  // -------------- Keyboard/Mouse interfaces ------------
  /**
   * Sends a keyboard event. **This method is usually called twice as a key is pressed (down) and released (up) for each keystroke.**
   *
   * For the keycodes, see [JavaScript Key Code Event Tool & List](https://https://www.toptal.com/developers/keycode).
   *
   * The common keycodes for the mobile game solution of TCGSDK
   * KEY_BACK = 158
   * KEY_MENU = 139
   * KEY_HOME = 172
   *
   * @param {Object} param
   * @param {number} param.key - keycode.
   * @param {boolean} param.down - Whether the key is pressed.
   * @param {number} [param.location] - 1 left, 2 right.
   * @param {string} [param.code] - Physical key code (KeyboardEvent.code).
   *
   * @example
   * // keydown
   * TCGSDK.sendKeyboardEvent({key: 32, down: true});
   * // keyup
   * TCGSDK.sendKeyboardEvent({key: 32, down:  false});
   *
   */
  sendKeyboardEvent({
    key,
    down,
    location,
    code,
  }: {
    key: number;
    down: boolean;
    location?: number;
    code?: string;
  }): void;
  /**
   * Sends a mouse event.
   *
   * @param {Object} param
   * @param {MouseEvent} param.type - The mouse event type. Valid values: 'mousedeltamove', 'mousemove', 'mouseleft', 'mouseright', 'mousescroll'.
   * @param {boolean} param.down Whether the mouse button is pressed (down) or released (up).
   * @param {boolean} [param.delta] mouse scroll，values between 1 and -1
   *
   * @example
   * // mouseleft down
   * TCGSDK.sendMouseEvent({type: 'mouseleft', down: true});
   * // mouseleft up
   * TCGSDK.sendMouseEvent({type: 'mouseleft', down: false});
   */
  sendMouseEvent({ type, down, delta }: { type: MouseEvent; down?: boolean; delta?: number }): void;
  /**
   * Sends a gamepad event.
   *
   * For the PC (if the browser supports the Gamepad API), TCGSDK has automatically listened and handled the event.
   *
   * @param {Object} param
   * @param {GamePadEvent} param.type - GamePadEvent 'gamepadconnect' | 'gamepaddisconnect' | 'gamepadkey' | 'axisleft' | 'axisright' | 'lt' | 'rt'
   * @param {boolean} [param.down] Whether the button is pressed (down) or released (up).
   * @param {number} [param.key] Gamepad key values 

• D-pad values: up: 0x01, down: 0x02 left: 0x04, right: 0x08

• X: 0x4000, Y: 0x8000, A: 0x1000, B: 0x2000, LB: 0x100, RB: 0x200

• select: 0x20

• start: 0x10

   * @param {number} [param.x] Using in lt/rt value: [0-255] or axisleft/axisright value: [-32767~32767]
   * @param {number} [param.y] Using in axisleft/axisright value: [-32767~32767]
   *
   * @example
   * // gamepadconnect
   * TCGSDK.sendGamepadEvent({ type: 'gamepadconnect' });
   * // gamepaddisconnect
   * TCGSDK.sendGamepadEvent({ type: 'gamepaddisconnect' });
   * // Send key for X
   * TCGSDK.sendGamepadEvent({ type: 'gamepadkey', key: '0x4000', down: true });
   * // lt
   * TCGSDK.sendGamepadEvent({ type: 'lt', x:  200, down: true });
   * // axisleft
   * TCGSDK.sendGamepadEvent({ type: 'axisleft', x: 10000, y: -10000 });
   */
  sendGamepadEvent({
    type,
    down,
    key,
    x,
    y,
  }: {
    type: GamePadEvent;
    down?: boolean;
    key?: number;
    x?: number;
    y?: number;
  }): void;
  /**
   * @deprecated
   *
   * @description
   * Sends mouse and keyboard events (underlying implementation).
   *
   * @param {RawEventData} params - The underlying raw data type, which can be used to send mouse, keyboard, and joystick messages.
   */
  sendRawEvent(params: RawEventData): void;
  /**
   * @deprecated
   *
   * @description
   * Sends the key sequence (underlying implementation).
   *
   * @param {RawEventData[]} params - The serialized data to be sent.
   */
  sendSeqRawEvents(params: RawEventData[]): void;
  /**
   * Sets the cursor sensitivity.
   * @param {number} value - Value range: A floating point number in the range of [0.01,100.0]
   */
  setMoveSensitivity(value: number): void;
  /**
   * Gets the current cursor sensitivity value.
   */
  getMoveSensitivity(): number;
  /**
   * @param {number} identifier The touch identifier, which must be unique for each touch point in case of multi-touch. The touch identifier of all events of the same touch point must be the same.
   * @param {TouchType} type The touch event type. Valid values: `touchstart`, `touchmove`, `touchend`, `touchcancel`. For the same touch point, `touchstart` must and can correspond to only one `touchend` or `touchcancel`.
   * @param {number} x The X coordinate of the touch point, which should be a number. However, if a floating point number is passed in, it will be processed as a logical coordinate.
   * @param {number} y The Y coordinate of the touch point, which should be a number. However, if a floating point number is passed in, it will be processed as a logical coordinate.
   *
   * @example
   * TCGSDK.mouseMove(id: 1, type: 'touchstart', pageX: 100, pageY: 100);
   *
   */
  mouseMove(identifier: number, type: string, x: number, y: number): void;
  /**
   * @deprecated
   *
   * Enables/Disables the cursor sliding mode, usually for mouse relative displacement.
   *
   * **This method is only applicable to mobile. In this mode, the mouse generates relative displacement.**
   *
   * @param {boolean} param - true: enable, false: disable
   */
  mouseTabletMode(param: boolean): void;
  /**
   * @param {number} mode
   *
   * Currently, three cursor modes are supported:
   *
   * mode=0: Fixed cursor image rendered on the page, if the default mouse image is not set, the system mouse will be used.
   *
   * mode=1: Cursor image delivered from the cloud and rendered by the browser page
   *
   * mode=2: (Not recommended) Cursor image rendered on the cloud page. In this case, the locally rendered cursor will be hidden. This mode has the best compatibility but causes a delay in cursor movement.
   *
   */
  setRemoteCursor(mode: 0 | 1 | 2 | number): void;
  /**
   * Setting the mouse status.
   *
   * Used to force show/force lock/auto-follow cloud apps to display or lock the mouse
   *
   * @param {string} status Three states are currently supported
   *
   * status='forceShow'
   *
   * status='forceLock'
   *
   * status='auto' Automatically follow the cloud application's mouse state, e.g. if the cloud application shows the mouse, the web page shows the mouse, if the cloud application hides the mouse, the web page locks the mouse.
   *
   *
   */
  setCursorState(status: 'forceShow' | 'forceLock' | 'auto'): void;
  /**
   * Sets whether to hide/show the cursor. However, the cursor hide/show setting distributed from the cloud may overwrite this setting.
   * @param {boolean} show
   */
  setCursorShowStat(show: boolean): void;
  /**
   * Gets the cursor hide/show status. Valid values: `true`, `false`.
   */
  getCursorShowStat(): boolean;
  /**
   * Sets whether to allow the cursor to be locked.
   *
   * @param {boolean} param=true - Valid values: `true` (yes), `false` (no). Default value: `true`.
   */
  setMouseCanLock(param: boolean): void;
  /**
   * Force Mouse Lock
   *
   * @param {boolean} param=true - Valid values: `true` (yes), `false` (no). Default value: `true`.
   */
  lockMouse(param: boolean): void;
  /**
   * @param {number} value The zooming factor, which is 1.0 by default and is the same as that in the cloud. Value range: [0.1,10].
   */
  setMobileCursorScale(value: number): void;
  /**
   * Resets the status of all cloud keys, which is used in scenarios where cloud keys become stuck.
   */
  clearRemoteKeys(): void;
  /**
   * Resets the cloud capsLock to lowercase.
   */
  resetRemoteCapsLock(): void;
  /**
   * Sets the default image of the cursor on the cloud rendering page.
   * @param {string} url The cursor image.
   */
  setDefaultCursorImage(url: string): void;
  /**
   * Sets whether the mouse/keyboard is available. On PC, mouse/keyboard events will be captured by the SDK and sent to the cloud by default.
   * @param {Object} param
   * @param {boolean} param.keyboard Whether the keyboard is available.
   * @param {boolean} param.mouse Whether the mouse is available.
   *
   * @example
   * TCGSDK.setKMStatus({keyboard: false, mouse: false});
   *
   */
  setKMStatus({ keyboard, mouse }: { keyboard: boolean; mouse: boolean }): { code: number };
  /**
   * Ban keyboard keys from the list
   *
   * Check the key code from [keycode](https://www.toptal.com/developers/keycode)
   *
   * @param {Object} param
   * @param {boolean} param.keyList
   *
   * @example
   * TCGSDK.setKeyboardBanList({ keyList: [18] });
   *
   */
  setKeyboardBanList({ keyList }: { keyList: number[] }): void;
  /**
   * Sets whether to hijack Ctrl/Cmd + V. When a user uses the paste feature, the content in the local clipboard will be sent to the cloud directly.
   *
   * **This method is usually used when the cloud input box is focused.**
   */
  setPaste(enable: boolean): void;
  /**
   * Cloud Phone/Cloud Mobile Game touch event
   *
   * **Get width and height from onRemoteScreenResolutionChange callback，the x and the y coordinates are relative coordinates of position **
   *
   * @param {Object} param
   * @param {number} param.finger_id touch finger id
   * @param {number} param.event_type touch event touchstart - 0，touchmove - 1，touchend - 2，touchcancel - 2
   * @param {number} param.x x coordinate
   * @param {number} param.y y coordinate
   *
   * @example
   * // start/end paired
   * TCGSDK.mobileTouchMove({finger_id: 0, event_type: 0, x: 111, y: 1102 });
   * TCGSDK.mobileTouchMove({finger_id: 0, event_type: 2, x: 111, y: 1102 });
   *
   */
  mobileTouchMove({
    finger_id,
    event_type,
    x,
    y,
  }: {
    /**
     * Using multi fingers by finger_id
     */
    finger_id: number;
    /**
     * touch event
     *
     * touchstart - 0
     * touchmove - 1
     * touchend - 2
     * touchcancel - 2
     */
    event_type: 0 | 1 | 2;
    /**
     * x coordinate, the top left corner is (0,0)
     */
    x: number;
    /**
     * y coordinate, the top left corner is (0,0)
     */
    y: number;
  }): void;
  // -------------- Video/Audio interfaces ------------
  /**
   * @deprecated
   *
   * @description
   * Sets bitrate and stream parameters. This API is used to set the recommended parameters, which may be dynamically adjusted in the cloud based on the game conditions.
   *
   * @param {Object} profile Currently available parameters include:
   * @param {number} [profile.fps] - The frame rate in fps. Value range: [10,60].
   * @param {number} [profile.max_bitrate] - The maximum bitrate in Mbps. Value range: [1,15].
   * @param {number} [profile.min_bitrate] - The minimum bitrate in Mbps. Value range: [1,15].
   * @param {number} [profile.video_width] - Video width
   * @param {number} [profile.video_height] - Video height
   * @param {'kbps'|'mbps'} [profile.unit] - Bitrate unit, default 'mbps'
   * @param {Function} [callback] The settings result callback function, which can be `null`.
   *
   * @example
   * TCGSDK.setStreamProfile({ fps: 60, max_bitrate: 8, min_bitrate: 5 });
   */
  setStreamProfile(
    profile: {
      fps?: number;
      max_bitrate?: number;
      min_bitrate?: number;
      video_width?: number;
      video_height?: number;
      unit?: 'Kbps' | 'Mbps';
    },
    callback?: Function,
  ): void;
  /**
   * Gets the parameters of the display area, such as margin, width, and height. Its parameters include:
   *
   * @returns `video` data obtained through `getBoundingClientRect`.
   * | Name          | Type                | Description                 |
   * | ------------- | ------------------- | --------------------------- |
   * | left          | number              | The value of the left margin between the view window and the display area.          |
   * | top           | number              | The value of the top margin between the view window and the display area.           |
   * | width         | number              | The playback element (video) width.       |
   * | height        | number              | The playback element (video) height.       |
   * | pixelRatio    | number              | `window.devicePixelRatio`: The ratio of the current display device pixel resolution.  |
   */
  getDisplayRect(): { left: number; top: number; width: number; height: number; pixelRatio: number };
  /**
   * Sets the video volume level.
   * @param {number} value number [0-1]
   *
   * @example
   * TCGSDK.setVideoVolume(0);
   *
   */
  setVideoVolume(value: number): void;
  /**
   * Sets the audio volume level.
   *
   * @param {number} value number [0-1]
   *
   * @example
   * TCGSDK.setAudioVolume(0);
   */
  setAudioVolume(value: number): void;
  /**
   * Gets the video volume level.
   */
  getVideoVolume(): number;
  /**
   * Gets the audio volume level.
   */
  getAudioVolume(): number;
  /**
   * Plays back the video.
   * @param {('play'|'pause')} status
   *
   * @example
   * TCGSDK.playVideo('play');
   */
  playVideo(status: 'play' | 'pause'): void | Promise<void>;
  /**
   * Plays the audio.
   *
   * * 'play' calls the audio element play functions, return Promise*
   *
   * @param {('play'|'pause')} status
   *
   * @example
   * TCGSDK.playAudio('play');
   */
  playAudio(status: 'play' | 'pause'): void | Promise<void>;
  /**
   * Gets the video element.
   *
   * @example
   * TCGSDK.getVideoElement();
   */
  getVideoElement(): HTMLVideoElement;
  /**
   * Gets the user media stream.
   */
  getUserMedia(): MediaStream;
  /**
   * Turns on/off the mic.
   * @param {Object} param
   * @param {('open'|'close')} param.status - The on/off status.
   * @param {(boolean | MicProfileConstraints )} [param.profile] - mic profile
   *
   * @returns {Promise<Object>}
   *
   * | Response      | Type    | Description                                                          |
   * | ------------- | ------- | -------------------------------------------------------------------- |
   * | code          | 0 or 1   | 0 success 1 failed |
   * | msg           | string  | message                          |
   * | userMedia     | MediaStream | mic media stream                                                 |
   *
   * @example
   * TCGSDK.switchMic({status: 'open'});
   */
  switchMic({
    status,
    profile,
  }: {
    status: 'open' | 'close';
    profile?: boolean | MicProfileConstraints;
  }): Promise<{ code: 0 | 1; msg: string; userMedia: MediaStream }>;
  /**
   * Turns on/off the camera.
   * @param {Object} param
   * @param {('open'|'close')} param.status - The on/off status.
   * @param {(boolean | CameraProfileConstraints | CameraProfileType)} [param.profile] - Camera profile.
   *
   * @returns {Promise<Object>}
   *
   * | Response      | Type    | Description                                                          |
   * | ------------- | ------- | -------------------------------------------------------------------- |
   * | code          | 0 or 1   | 0 success 1 failed |
   * | msg           | string  | message                          |
   * | userMedia     | MediaStream | camera media stream                                              |
   *
   * @example
   * TCGSDK.switchCamera({status: 'open'});
   * TCGSDK.switchCamera({status: 'close'});
   * // Open 'environment' camera in mobile devices.
   * TCGSDK.switchCamera({ status: 'open', profile: { deviceId: 'environment' } });
   */
  switchCamera({
    status,
    profile,
  }: {
    status: 'open' | 'close';
    profile?: boolean | CameraProfileConstraints | CameraProfileType;
  }): Promise<{ code: 0 | 1; msg: string; userMedia: MediaStream }>;
  /**
   * @async
   *
   * @description Sets the mic capturing quality.
   *
   * @param {MicProfileConstraints} profile - `MicProfileConstraints` is an `Object`, which contains the following parameters:
   * @param {number} [profile.sampleRate=44100] - The sample rate. Default value: `44100`.
   * @param {ConstrainBoolean} [profile.echoCancellation=true] - Whether to enable echo cancellation. Default value: `true`.
   * @param {ConstrainBoolean} [profile.noiseSuppression=true] - Whether to enable noise suppression. Default value: `true`.
   * @param {ConstrainBoolean} [profile.autoGainControl=true] - Whether to enable automatic gain control. Default value: `true`.
   * @param {string} [profile.deviceId] - The ID of the input device, which can be obtained through the `getDevices` API. The device selected by the system is used by default.
   *
   * @returns {Promise<Object>}
   *
   * | Response      | Type    | Description                                                          |
   * | ------------- | ------- | -------------------------------------------------------------------- |
   * | code          | 0 or 1   | 0 success 1 failed |
   * | msg           | string  | message                          |
   * | userMedia     | MediaStream | mic media stream                                                 |
   *
   * @example
   * TCGSDK.setMicProfile({sampleRate: 44100, echoCancellation: true, noiseSuppression: true, autoGainControl: true});
   */
  setMicProfile(profile: MicProfileConstraints): Promise<{ code: 0 | 1; msg: string; userMedia: MediaStream }>;
  /**
   * @async
   *
   * @description Sets the camera capturing quality.
   *
   * @param {(CameraProfileType|CameraProfileConstraints)} profile CameraProfileType = "120p" | "180p" | "240p" | "360p" | "480p" | "720p" | "1080p"
   *
   * `CameraProfileConstraints` is an `Object`, which contains the following parameters:
   *
   * @param {number} [profile.width=640] - The width. Default value: `640`.
   * @param {number} [profile.height=480] - The height. Default value: `480`.
   * @param {number} [profile.frameRate=15] - The frame rate. Default value: `15`.
   * @param {number} [profile.bitrate=600] - The bitrate in Kbps. Default value: `600`.
   * @param {string} [profile.deviceId] - The ID of the input device, which can be obtained through the `getDevices` API. The device selected by the system is used by default. Mobile can pass 'user' | 'environment', to use front/rear camera.
   *
   * @returns {Promise<Object>}
   *
   * | Response      | Type    | Description                                                          |
   * | ------------- | ------- | -------------------------------------------------------------------- |
   * | code          | 0 or 1   | 0 success 1 failed |
   * | msg           | string  | message                          |
   * | userMedia     | MediaStream | camera media stream                                              |
   *
   * @example
   * // Set the resolution
   * TCGSDK.setCameraProfile('720p');
   * // Custom settings
   * TCGSDK.setCameraProfile({width: '1920', height: '1080', frameRate: '60', bitrate: 2000});
   * // Switch camera in mobile
   * TCGSDK.setCameraProfile({ deviceId: 'environment' });
   * TCGSDK.setCameraProfile({ deviceId: 'user' });
   *
   */
  setCameraProfile(
    profile: CameraProfileConstraints | CameraProfileType,
  ): Promise<{ code: 0 | 1; msg: string; userMedia: MediaStream }>;
  /**
   * Gets all devices.
   *
   * @returns {MediaDeviceInfo[]}
   */
  getDevices(): Promise<MediaDeviceInfo[]>;
  /**
   * Sets the video rotation angle.
   *
   * -We recommend you do not implement screen rotation out of the SDK, as screen rotation involves complex coordinate conversion, which is already implemented in the SDK. The SDK also implements plugin rotation and data processing internally. Therefore, we recommend you use this method or directly configure automatic rotation in the `Init` parameter.-
   *
   * @param {Object} param
   * @param {(0|90|270)} param.deg=0 - Currently, 0 and 270 degrees are supported for mobile games, and 0 and 90 degrees are supported for other applications.
   * @param {boolean} [param.rotateContainer=true] - Whether to rotate the entire HTML view. Default value: `true`.
   * @param {boolean} [param.rotateMountPoint=false] - Whether to rotate the `mountPoint` node. Default value: `false`.
   *
   * @example
   * // Rotate an HTML view
   * TCGSDK.setVideoOrientation({ deg: 90, rotateContainer: true });
   * // Rotate `MountPoint`
   * TCGSDK.setVideoOrientation({ deg: 90, rotateMountPoint: true });
   */
  setVideoOrientation({
    deg,
    rotateContainer,
    rotateMountPoint,
  }: {
    deg: number;
    rotateContainer?: boolean;
    rotateMountPoint?: boolean;
  }): void;
  /**
   * Sets the viewport mode. This only changes the frontend video display mode and does not modify cloud device resolution or stream profile.
   *
   * contain: Fit inside the container with black bars when aspect ratios differ.
   *
   * cover: Fill the container and crop the overflowing area.
   *
   * fill: Stretch both width and height to fill the container, which may distort the image.
   */
  setViewPort({ mode }?: { mode?: 'contain' | 'cover' | 'fill' }): {
    code: number;
    message: string;
    mode?: 'contain' | 'cover' | 'fill';
    width?: number;
    height?: number;
  };
  /**
   * Gets the page size.
   *
   * @returns {Object} { width: number; height: number };
   *
   * @example
   * const {width, height} = TCGSDK.getPageSize();
   *
   */
  getPageSize(): { width: number; height: number };
  // -------------- Debug/Log interfaces ------------
  /**
   * Enables/Disables the debugging mode. If it is enabled, logs will be printed in the console. It can also be set through the `Init` parameter.
   * @param {Object} param
   * @param {boolean} [param.showLog] - Whether to print all logs of the SDK.
   * @param {boolean} [param.showStats] - Whether to display the WebRTC status on the data panel. You can also press CTRL + ~ to display it.
   * @param {boolean} [param.showSendKmData] - Whether to print the messages input by the keyboard/mouse.
   * @param {boolean} [param.showSendAckData] - Whether to print the sent ACK messages.
   * @param {boolean} [param.showSendHbData] - Whether to print the sent heartbeat messages.
   * @param {boolean} [param.showOnHbMessage] - Whether to print the heartbeat response packet messages.
   * @param {boolean} [param.showOnKmMessage] - Whether to print the keyboard/mouse response messages.
   * @param {boolean} [param.showOnAckMessage] - Whether to print the ACK response packet messages.
   * @param {boolean} [param.showOnCdMessage] - Whether to print the CD response packet messages.
   * @param {boolean} [param.showOnSvMessage] - Whether to print the server response packet messages.
   *
   * @example
   * TCGSDK.setDebugMode({showLog: true, showStats: true});
   *
   */
  setDebugMode({
    showStats,
    showSendKmData,
    showSendAckData,
    showSendHbData,
    showSendCloudDeviceData,
    showOnHbMessage,
    showOnKmMessage,
    showOnAckMessage,
    showOnCdMessage,
    showOnSvMessage,
    showOnCloudDeviceMessage,
    showLog,
  }: DebugSettingParams): void;
  /**
   * Reports logs.
   *
   * @returns {Object}   { code: number; message: string } code=0 success code=-1 failed
   *
   */
  reportLog(): { code: number; message: string };
  /**
   * Sets the log callback function to facilitate external access to detailed logs. The purpose of this API is the same as the `onLog` callback passed in during `init`.
   * @param {Function} handler
   */
  setLogHandler(handler: Function): void;
  /**
   * Sets whether to report performance logs.
   */
  toggleMetricReportBulk(start: boolean): void;
  // -------------- Multi-player cloud game interfaces ------------
  /**
   * **Multi-player cloud game**
   *
   * Gets the volume level of the specified player.
   *
   * @param {string} id User ID
   */
  getPlayerVolume(id: string): number;
  /**
   * **Multi-player cloud game**
   *
   * Sets the volume level of the specified player.
   *
   * @param {string} id User ID
   * @param {number} val Volume [0-1]
   */
  setPlayerVolume(id: string, val: number): number;
  /**
   * **Multi-player cloud game**
   *
   * Gets all seats.
   *
   * @returns {Promise<SeatsInfo>} Returns Promise object.
   */
  getSeats(): Promise<SeatsInfo>;
  /**
   * **Multi-player cloud game**
   *
   * Applies for switching the role or seat (by a guest). The response codes are as detailed below:
   * @param {Object} param
   * @param {string} param.user_id - The user ID.
   * @param {('viewer' | 'player')} param.to_role - The role to be switched to.
   * @param {number} param.seat_index - The seat number.
   *
   * @returns {Promise<{code: number}>} The response codes are as detailed below:
   *
   * | Code     | Description                    |
   * | -------- | ------------------------------ |
   * | 0        | Success                        |
   * | 1001     | MultiPlayerInvalidSeatIndex    |
   * | 1002     | MultiPlayerNoAuthorized        |
   * | 1003     | MultiPlayerNoSuchRole          |
   * | 1004     | MultiPlayerNoSuchUser          |
   * | 1005     | MultiPlayerAssignSeatFailed    |
   * | 1006     | MultiPlayerJsonParseFailed     |
   * | 1007     | MultiPlayerIgnoredHostSubmit   |
   */
  submitSeatChange(param: SeatChangeInfo): Promise<{ code: number }>;
  /**
   * **Multi-player cloud game**
   *
   * Only the host player can call this API. The response codes are as detailed below:
   *
   * @param {Object} param
   * @param {string} param.user_id - The user ID.
   * @param {('viewer' | 'player')} param.to_role - The role to be switched to.
   * @param {number} param.seat_index - The seat number.
   *
   * @returns {Promise<{code: number}>} The response codes are as detailed below:
   *
   * | Code     | Description                    |
   * | -------- | ------------------------------ |
   * | 0        | Success                        |
   * | 1001     | MultiPlayerInvalidSeatIndex    |
   * | 1002     | MultiPlayerNoAuthorized        |
   * | 1003     | MultiPlayerNoSuchRole          |
   * | 1004     | MultiPlayerNoSuchUser          |
   * | 1005     | MultiPlayerAssignSeatFailed    |
   * | 1006     | MultiPlayerJsonParseFailed     |
   * | 1007     | MultiPlayerIgnoredHostSubmit   |
   *
   */
  seatChange(param: SeatChangeInfo): Promise<{ code: number }>;
  /**
   * **Multi-player cloud game**
   *
   * Switches the mic status.
   *
   * @param {Object} param
   * @param {string} param.status - `1`: Actively mute the mic. `2`: Unmute the mic.
   * @param {string} param.user_id - The user ID
   *
   * @returns {Promise<ChangeMicStatusResponse>} ChangeMicStatusResponse, which has the following types:
   *
   * | Response      | Type    | Description                                                          |
   * | ------------- | ------- | -------------------------------------------------------------------- |
   * | type          | string  | mic_status (0 ==> Success ; -2 ==> NoAuthorized ; -4 ==> NoSuchUser) |
   * | code          | number  | 0 ==> The mic is muted by the admin; 1 ==> The mic is muted by the user actively; 2 ==> The mic is unmuted                           |
   * | status        | number  | status (optional)                                                     |
   * | user_id       | string  | user_id (optional)                                                    |
   *
   */
  changeMicStatus(param: { status: number; user_id: string }): Promise<ChangeMicStatusResponse>;
}

// TCGSDK is the instance of CloudGamingWebSDK, which has been mounted on window and can be used directly
declare const TCGSDK: CloudGamingWebSDK;

export default TCGSDK;
