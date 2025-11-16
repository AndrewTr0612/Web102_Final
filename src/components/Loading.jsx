import React from 'react'

const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col justify-center items-center min-h-64">
      <div className="relative">
        {/* Spinning circle animation */}
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
      <p className="mt-4 text-lg text-gray-600 animate-pulse">{message}</p>
    </div>
  )
}

export default Loading
