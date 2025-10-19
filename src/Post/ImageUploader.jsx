import { useState } from "react";
import "./ImageUpload.css";

function ImageUpload({ onImageSelect }) {
  const [fileName, setFileName] = useState("");
  const [imageBlob, setImageBlob] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
      

      const blob = new Blob([file], { type: file.type });
      setImageBlob(blob);
      
      if (onImageSelect) {
        onImageSelect(blob, file.name); 
      }
    }
  };

  const handleBrowseClick = () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = handleFileChange;
    fileInput.click();
  };

  const handleUpload = () => {
    if (imageBlob) {
      alert(`Uploading: ${fileName} (Blob size: ${imageBlob.size} bytes)`);
    } else {
      alert('Please select a file first');
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-label">Add an image:</div>
      <div className="upload-controls">
        <input 
          className="u"
          type="text"
          value={fileName}
          readOnly
          placeholder="No file selected"
        />
        <button className="b" onClick={handleBrowseClick}>
          Browse
        </button>
        <button className="upload-btn" onClick={handleUpload}>
          Upload
        </button>
      </div>
    </div>
  );
}

export default ImageUpload;