import { useState } from 'react';
import Titlebox from './Titlebox.jsx';
import Bodyy2 from './Bodyy2.jsx';
import ImageUpload from './ImageUploader.jsx';
import { db } from './firebase.js';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function ArticleList() {
  const [title, setTitle] = useState('');
  const [abstract, setAbstract] = useState('');
  const [articleText, setArticleText] = useState('');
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
    console.log('Abstract:', abstract);
    console.log('Article Text:', articleText);
    console.log('Tags:', tags);
    console.log('Image Blob:', imageBlob);
    
    if (!title || !abstract || !articleText || !tags) {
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
        abstract: abstract,
        description: articleText,
        tags: tags,
        imageData: imageData, 
        fileName: fileName,
        imageSize: imageBlob ? imageBlob.size : 0,
        type: 'article',
        createdAt: serverTimestamp()
      });

      console.log('Document written with ID: ', docRef.id);
      alert(`Article posted successfully! ID: ${docRef.id}`);
      
     
      setTitle('');
      setAbstract('');
      setArticleText('');
      setTags('');
      setImageBlob(null);
      setFileName('');
      
    } catch (error) {
      console.error('Error adding document: ', error);
      alert('Error posting article: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <Titlebox 
        label="Title"  
        placeholder="Enter a Descriptive title" 
        value={title}
        onChange={setTitle}
      />
      
      <ImageUpload onImageSelect={handleImageSelect} />
      
      <Bodyy2  
        abstract="Abstract" 
        text2="Enter a 1-paragraph abstract"
        problem="Article Text" 
        text="Enter a 1-paragraph abstract"
        abstractValue={abstract}
        articleValue={articleText}
        tagsValue={tags}
        onAbstractChange={setAbstract}
        onArticleChange={setArticleText}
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

export default ArticleList;