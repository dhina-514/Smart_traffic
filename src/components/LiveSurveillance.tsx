import React from 'react';

const LiveSurveillance: React.FC = () => {
  const containerStyle: React.CSSProperties = {
    padding: '24px',
    background: '#0f1419',
    minHeight: '100vh',
    color: 'white',
    fontFamily: 'Arial, sans-serif'
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    paddingBottom: '16px',
    borderBottom: '1px solid #2a3441'
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: '600',
    color: '#ffffff',
    margin: '0 0 4px 0'
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: '14px',
    color: '#8b949e',
    margin: '0'
  };

  const liveIndicatorStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(22, 163, 74, 0.1)',
    padding: '8px 16px',
    borderRadius: '20px',
    border: '1px solid rgba(22, 163, 74, 0.3)'
  };

  const liveDotStyle: React.CSSProperties = {
    width: '8px',
    height: '8px',
    background: '#16a34a',
    borderRadius: '50%'
  };

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '24px',
    maxWidth: '1400px'
  };

  const cameraFeedStyle: React.CSSProperties = {
    background: '#1c2128',
    border: '1px solid #2a3441',
    borderRadius: '12px',
    overflow: 'hidden'
  };

  const cameraHeaderStyle: React.CSSProperties = {
    padding: '16px 20px',
    background: '#21262d',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottom: '1px solid #2a3441'
  };

  const videoContainerStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '240px',
    background: '#0d1117',
    overflow: 'hidden'
  };

  const videoStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as const,
    background: '#0d1117'
  };

  const overlayStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0d1117'
  };

  const statsStyle: React.CSSProperties = {
    padding: '16px 20px',
    background: '#1c2128',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const badgeStyle: React.CSSProperties = {
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '11px',
    fontWeight: '600',
    textTransform: 'uppercase' as const,
    marginLeft: '8px'
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div>
          <h1 style={titleStyle}>Live Surveillance</h1>
          <p style={subtitleStyle}>Real-time camera feeds from traffic intersections</p>
        </div>
        <div style={liveIndicatorStyle}>
          <div style={liveDotStyle}></div>
          <span style={{ fontSize: '14px', fontWeight: '500', color: '#16a34a' }}>Live Stream Active</span>
        </div>
      </div>

      <div style={gridStyle}>
        {/* CAM-001 - Traffic Intersection */}
        <div style={cameraFeedStyle}>
          <div style={cameraHeaderStyle}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', margin: '0 0 4px 0' }}>CAM-001</h3>
              <p style={{ fontSize: '13px', color: '#8b949e', margin: '0' }}>MG Road Junction - North</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ ...badgeStyle, background: '#1f6feb', color: 'white' }}>FHD</span>
              <span style={{ ...badgeStyle, background: '#16a34a', color: 'white' }}>Online</span>
            </div>
          </div>
          <div style={videoContainerStyle}>
            <video style={videoStyle} loop muted controls playsInline autoPlay>
              <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" type="video/mp4" />
              <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div style={statsStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Viewers:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>24</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Uptime:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>98.5%</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>FPS:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>30</span>
            </div>
          </div>
        </div>

        {/* CAM-002 - Highway Traffic */}
        <div style={cameraFeedStyle}>
          <div style={cameraHeaderStyle}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', margin: '0 0 4px 0' }}>CAM-002</h3>
              <p style={{ fontSize: '13px', color: '#8b949e', margin: '0' }}>MG Road Junction - South</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ ...badgeStyle, background: '#656d76', color: 'white' }}>HD</span>
              <span style={{ ...badgeStyle, background: '#16a34a', color: 'white' }}>Online</span>
            </div>
          </div>
          <div style={videoContainerStyle}>
            <video style={videoStyle} loop muted controls playsInline autoPlay>
              <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4" type="video/mp4" />
              <source src="https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div style={statsStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Viewers:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>24</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Uptime:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>98.5%</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>FPS:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>30</span>
            </div>
          </div>
        </div>

        {/* CAM-003 - Street Traffic */}
        <div style={cameraFeedStyle}>
          <div style={cameraHeaderStyle}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', margin: '0 0 4px 0' }}>CAM-003</h3>
              <p style={{ fontSize: '13px', color: '#8b949e', margin: '0' }}>Connaught Place - East</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ ...badgeStyle, background: '#1f6feb', color: 'white' }}>FHD</span>
              <span style={{ ...badgeStyle, background: '#16a34a', color: 'white' }}>Online</span>
            </div>
          </div>
          <div style={videoContainerStyle}>
            <video style={videoStyle} loop muted controls playsInline autoPlay>
              <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4" type="video/mp4" />
              <source src="/videos/cam-003.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div style={statsStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Viewers:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>24</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Uptime:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>98.5%</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>FPS:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>30</span>
            </div>
          </div>
        </div>

        {/* CAM-004 - Maintenance */}
        <div style={cameraFeedStyle}>
          <div style={cameraHeaderStyle}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', margin: '0 0 4px 0' }}>CAM-004</h3>
              <p style={{ fontSize: '13px', color: '#8b949e', margin: '0' }}>Connaught Place - West</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ ...badgeStyle, background: '#656d76', color: 'white' }}>HD</span>
              <span style={{ ...badgeStyle, background: '#eab308', color: 'black' }}>Maintenance</span>
            </div>
          </div>
          <div style={videoContainerStyle}>
            <div style={overlayStyle}>
              <div style={{ fontSize: '48px', marginBottom: '12px', opacity: 0.7 }}>⚙️</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#eab308', marginBottom: '4px' }}>Under Maintenance</div>
              <div style={{ fontSize: '13px', color: '#8b949e' }}>Camera temporarily unavailable</div>
            </div>
          </div>
          <div style={statsStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Viewers:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>0</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Uptime:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>0%</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>FPS:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>0</span>
            </div>
          </div>
        </div>

        {/* CAM-005 - Traffic Monitoring */}
        <div style={cameraFeedStyle}>
          <div style={cameraHeaderStyle}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', margin: '0 0 4px 0' }}>CAM-005</h3>
              <p style={{ fontSize: '13px', color: '#8b949e', margin: '0' }}>Marine Drive - Central</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ ...badgeStyle, background: '#7c3aed', color: 'white' }}>4K</span>
              <span style={{ ...badgeStyle, background: '#16a34a', color: 'white' }}>Online</span>
            </div>
          </div>
          <div style={videoContainerStyle}>
            <video style={videoStyle} loop muted controls playsInline autoPlay>
              <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TeardropFile.mp4" type="video/mp4" />
              <source src="/videos/cam-005.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div style={statsStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Viewers:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>24</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Uptime:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>98.5%</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>FPS:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>30</span>
            </div>
          </div>
        </div>

        {/* CAM-006 - Offline */}
        <div style={cameraFeedStyle}>
          <div style={cameraHeaderStyle}>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', margin: '0 0 4px 0' }}>CAM-006</h3>
              <p style={{ fontSize: '13px', color: '#8b949e', margin: '0' }}>Park Street - Main</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ ...badgeStyle, background: '#1f6feb', color: 'white' }}>FHD</span>
              <span style={{ ...badgeStyle, background: '#dc2626', color: 'white' }}>Offline</span>
            </div>
          </div>
          <div style={videoContainerStyle}>
            <div style={overlayStyle}>
              <div style={{ fontSize: '48px', marginBottom: '12px', opacity: 0.7 }}>📵</div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#dc2626', marginBottom: '4px' }}>Camera Offline</div>
              <div style={{ fontSize: '13px', color: '#8b949e' }}>Unable to connect</div>
            </div>
          </div>
          <div style={statsStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Viewers:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>0</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>Uptime:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>0%</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '11px', color: '#8b949e', textTransform: 'uppercase', fontWeight: '500' }}>FPS:</span>
              <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { LiveSurveillance };
export default LiveSurveillance;