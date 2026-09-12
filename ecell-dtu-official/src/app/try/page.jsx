'use client'
import React, { useState } from 'react';

const Page = () => {
    const [zoom, setZoom] = useState(200); // Default zoom level is 100%

    const handleZoomIn = () => {
        setZoom((prevZoom) => Math.min(prevZoom + 25, 500)); // Max zoom is 500%
    };

    const handleZoomOut = () => {
        setZoom((prevZoom) => Math.max(prevZoom - 25, 50)); // Min zoom is 50%
    };

    return (
        <div>
            {/* Zoom Controls */}
            <div style={{ marginBottom: '10px' }}>
                <button onClick={handleZoomOut}>-</button>
                <span style={{ margin: '0 15px' }}>{zoom}%</span>
                <button onClick={handleZoomIn}>+</button>
            </div>

            {/* Display PDF in iframe with zoom and toolbar hidden */}
            <iframe
                src={`/dsv.pdf#zoom=${zoom}&toolbar=0`}
                width="100%"
                height="800px"
                title="PDF Viewer"
                style={{ border: 'none' }}
            />
        </div>
    );
};

export default Page;
