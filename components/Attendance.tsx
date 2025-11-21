import React, { useState, useRef } from 'react';
import { MapPin, QrCode, RefreshCw, Check } from 'lucide-react';

export const Attendance: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [checkedIn, setCheckedIn] = useState(false);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'locating' | 'success' | 'error'>('idle');
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    setScanning(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      // Simulate QR Scan Success after 3 seconds
      setTimeout(() => {
        stopCamera(stream);
        handleCheckIn();
      }, 3000);
    } catch (err) {
      console.error("Camera error", err);
      setScanning(false);
    }
  };

  const stopCamera = (stream: MediaStream) => {
    stream.getTracks().forEach(track => track.stop());
    setScanning(false);
  };

  const handleCheckIn = () => {
    setLocationStatus('locating');
    // Simulate Geofence Check
    setTimeout(() => {
      setLocationStatus('success');
      setCheckedIn(true);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Smart Attendance</h1>
        <p className="text-slate-500">Scan QR Code within the class geofence to mark presence.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Scanner Section */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 flex flex-col items-center justify-center min-h-[400px]">
           {checkedIn ? (
             <div className="text-center animate-fade-in">
               <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Check className="w-10 h-10" />
               </div>
               <h2 className="text-2xl font-bold text-slate-800">Checked In!</h2>
               <p className="text-slate-500 mt-2">You have successfully marked attendance for <br/><span className="font-semibold text-slate-700">Data Structures (CS-101)</span></p>
               <p className="text-sm text-slate-400 mt-4">{new Date().toLocaleString()}</p>
             </div>
           ) : scanning ? (
             <div className="relative w-full max-w-sm aspect-square bg-black rounded-lg overflow-hidden">
               <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover opacity-80"></video>
               <div className="absolute inset-0 border-2 border-blue-500 animate-pulse m-12 rounded-lg"></div>
               <div className="absolute bottom-4 left-0 right-0 text-center text-white text-sm font-medium">Align QR Code within frame</div>
             </div>
           ) : (
             <div className="text-center">
               <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                 <QrCode className="w-10 h-10" />
               </div>
               <h3 className="text-lg font-semibold text-slate-800 mb-2">Ready to Check In?</h3>
               <p className="text-slate-500 mb-8 max-w-xs mx-auto">Ensure you are inside the classroom. The system will verify your GPS location.</p>
               <button 
                 onClick={startCamera}
                 className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center mx-auto"
               >
                 <QrCode className="w-5 h-5 mr-2" />
                 Scan QR Code
               </button>
             </div>
           )}
        </div>

        {/* Status Section */}
        <div className="space-y-6">
          {/* Map Mock */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-red-500" />
              Geofence Verification
            </h3>
            <div className="w-full h-48 bg-slate-100 rounded-lg relative overflow-hidden flex items-center justify-center border border-gray-200">
              {/* Simple Map Representation */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-1 opacity-10">
                {Array.from({length: 24}).map((_, i) => <div key={i} className="border border-slate-300"></div>)}
              </div>
              
              {locationStatus === 'locating' && (
                <div className="absolute inset-0 bg-black/5 flex items-center justify-center backdrop-blur-[1px]">
                  <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-lg">
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin text-blue-600" />
                    <span className="text-sm font-medium">Verifying Location...</span>
                  </div>
                </div>
              )}

              <div className="relative z-10 flex flex-col items-center">
                 <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center transition-colors ${locationStatus === 'success' ? 'border-green-500 bg-green-50' : 'border-blue-200 bg-blue-50'}`}>
                   <MapPin className={`w-8 h-8 ${locationStatus === 'success' ? 'text-green-500' : 'text-blue-500'}`} />
                 </div>
                 {locationStatus === 'success' && <span className="mt-2 text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">Location Verified</span>}
              </div>
            </div>
            <div className="mt-4 text-sm text-slate-500">
              <p>Current Location: <span className="font-mono text-slate-700">37.7749° N, 122.4194° W</span></p>
              <p>Target Geofence: <span className="font-mono text-slate-700">Tech Hall A (Radius: 20m)</span></p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
             <h3 className="font-bold text-slate-800 mb-4">Today's Classes</h3>
             <div className="space-y-4">
               {[
                 { name: 'Data Structures', time: '09:00 AM', status: checkedIn ? 'Present' : 'Active', color: 'blue' },
                 { name: 'Web Development', time: '11:00 AM', status: 'Upcoming', color: 'gray' },
                 { name: 'System Design', time: '02:00 PM', status: 'Upcoming', color: 'gray' },
               ].map((cls, idx) => (
                 <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                   <div>
                     <p className="font-semibold text-slate-800 text-sm">{cls.name}</p>
                     <p className="text-xs text-slate-500">{cls.time}</p>
                   </div>
                   <span className={`text-xs font-bold px-2 py-1 rounded ${cls.status === 'Present' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                     {cls.status}
                   </span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};