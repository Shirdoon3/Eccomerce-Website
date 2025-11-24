import React from 'react';
import { LifeLine } from 'react-loading-indicators';

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <LifeLine
        color="#32cd32"
        size="large"
        text=""
        textColor=""
      />
    </div>
  );
};

export default Loading;
