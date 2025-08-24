import React from 'react';

const Login = () => {
  const handleClick = () => {
    // Replace 'http://localhost:8000/' with the URL you want to open
    window.open('http://localhost:8000/', '_blank');
  };

  return (
    <div
      style={{
        backgroundColor: '#092635',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '24px',
        color: 'white',
        fontFamily: 'Arial, sans-serif', // Change the font style
      }}
    >
      <h1 style={{ marginBottom: '20px', fontFamily: 'Georgia, serif', color: '#3498db' }}>Book Your Travel</h1>
      <button
         style={{
          backgroundColor: '#3498db', // Change the button color
          color: 'white',
          padding: '15px 30px',
          fontSize: '20px', // Change the button font size
          border: 'none',
          cursor: 'pointer',
          borderRadius: '0px', // Change the button border-radius
          boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)', // Add a box shadow
          transition: 'background-color 0.3s ease',
        }}
        onClick={handleClick}
        onMouseOver={(e) => e.target.style.backgroundColor = '#2c3e50'} // Change the button color on hover
        onMouseOut={(e) => e.target.style.backgroundColor = '#3498db'}
      >
        Book Now
      </button>
    </div>
  );
};

export default Login;
