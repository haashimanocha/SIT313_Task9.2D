import { useState } from 'react';
import Titlebox from './Titlebox.jsx';
import Bodyy from './Bodyy.jsx';
import ImageUpload from './ImageUploader.jsx';
import { db } from './firebase.js';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './DesList.css';

function DesList() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [imageBlob, setImageBlob] = useState(null);
  const [fileName, setFileName] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleImageSelect = (blob, name) => {
    setImageBlob(blob);
    setFileName(name);
  };

 
  const blobToBase64 = (blob) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result;
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handlePost = async () => {
    console.log('=== FORM VALUES ===');
    console.log('Title:', title);
    console.log('Description:', description);
    console.log('Tags:', tags);
    console.log('Image Blob:', imageBlob);
    
    if (!title || !description || !tags) {
      alert('Please fill all fields');
      return;
    }

    setUploading(true);

    try {
      let imageData = '';
      

      if (imageBlob) {
        console.log('Converting blob to base64...');
        imageData = await blobToBase64(imageBlob);
        console.log('Image converted to base64, length:', imageData.length);
      }


      console.log('Saving data to Firestore...');
      const docRef = await addDoc(collection(db, 'questions'), {
        title: title,
        description: description,
        tags: tags,
        imageData: imageData, 
        fileName: fileName,
        imageSize: imageBlob ? imageBlob.size : 0,
        type: 'question',
        createdAt: serverTimestamp()
      });

      console.log('Document written with ID: ', docRef.id);
      alert(`Question posted successfully! ID: ${docRef.id}`);
      

      setTitle('');
      setDescription('');
      setTags('');
      setImageBlob(null);
      setFileName('');
      
    } catch (error) {
      console.error('Error adding document: ', error);
      alert('Error posting question: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      
      <Titlebox 
        label="Title"  
        placeholder="Start your question with how, what, why, etc." 
        value={title}
        onChange={setTitle}
      />
      
      <ImageUpload onImageSelect={handleImageSelect} />
      
      <Bodyy 
        problem="Describe your Problem" 
        text=""
        descriptionValue={description}
        tagsValue={tags}
        onDescriptionChange={setDescription}
        onTagsChange={setTags}
      />
      
      <button 
        className='post' 
        onClick={handlePost}
        disabled={uploading}
      >
        {uploading ? 'Posting...' : 'Post'}
      </button>
    </div>
  );
}

export default DesList;