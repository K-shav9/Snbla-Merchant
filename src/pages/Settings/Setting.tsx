import React, { useEffect } from 'react'

const Setting = () => {
  useEffect(() => {
    document.title = "Setting | Snbla";
  }, []);
  return (
    <div>
      <h1 className="text-3xl font-bold text-left mb-6">Settings</h1>
    </div>
  );
}

export default Setting
