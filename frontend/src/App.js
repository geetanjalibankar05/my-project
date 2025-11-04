import React, {useState} from 'react';
function App(){
  const [file, setFile] = useState(null);
  const API = process.env.REACT_APP_FILES_API || 'http://localhost:8080';
  async function upload(){
    if(!file) return alert('choose file');
    const key = `demo/${Date.now()}_${file.name}`;
    const r = await fetch(`${API}/presign`, { method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer demo'}, body: JSON.stringify({ key, contentType: file.type })});
    const { url } = await r.json();
    await fetch(url, { method:'PUT', body: file, headers: { 'Content-Type': file.type }});
    alert('Uploaded!');
  }
  return (
    <div className="container mt-5">
      <h2 className="text-primary">Cloud FileShare — Demo</h2>
      <div className="card p-3 my-3">
        <input type="file" onChange={e=>setFile(e.target.files[0])}/>
        <button className="btn btn-success mt-2" onClick={upload}>Upload</button>
      </div>
    </div>
  );
}
export default App;
