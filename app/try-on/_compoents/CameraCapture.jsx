'use client';

import React, { useRef, useState } from 'react';

const CameraCapture = ({ onCapture }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streaming, setStreaming] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setStreaming(true);
    } catch (err) {
      alert('Error accessing camera: ' + err.message);
    }
  };

  const captureImage = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0);
    const imageUrl = canvas.toDataURL('image/png');
    onCapture(imageUrl); // send to parent
  };

  return (
    <div className="space-y-4 text-center">
      {!streaming && (
        <button
          onClick={startCamera}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          📷 Start Camera
        </button>
      )}

      {streaming && (
        <>
          <video ref={videoRef} autoPlay playsInline className="mx-auto w-full max-w-sm rounded shadow" />
          <button
            onClick={captureImage}
            className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            📸 Capture Photo
          </button>
        </>
      )}

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

export default CameraCapture;
