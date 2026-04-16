import React from 'react';
import { auth } from '../firebaseConfig';
import { useNavigate } from 'react-router-dom';

export default function ProviderDash() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Provider Dashboard</h1>
      <p>Manage your service requests here.</p>
      <div style={{ padding: '20px', backgroundColor: '#fff3cd', borderRadius: '8px' }}>
        <h3>New Requests:</h3>
        <p>No new requests at the moment.</p>
      </div>
      <button onClick={() => { auth.signOut(); navigate('/login'); }} style={{ marginTop: '20px' }}>Logout</button>
    </div>
  );
}