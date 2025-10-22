import { useState, useCallback } from 'react';
import axios from 'axios';
import './App.css';
import Header from './components/Header/Header';
import Upload from './components/Upload/Upload';
import ImageDisplay from './components/ImageDisplay/ImageDisplay';
import Footer from './components/Footer/Footer';

function App() {
  const [originalImage, setOriginalImage] = useState(null);
  const [processedImage, setProcessedImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onDrop = useCallback(acceptedFiles => {
    const file = acceptedFiles[0];
    setOriginalImage(URL.createObjectURL(file));
    setProcessedImage(null);
    setImageFile(file);
    setError(null);
    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);

    axios.post('http://localhost:5001/api/remove-background', formData, {
      responseType: 'blob'
    })
    .then(response => {
      setProcessedImage(URL.createObjectURL(response.data));
    })
    .catch(err => {
      console.error("Error processing image:", err);
      setError('Failed to process image. Please try again.');
    })
    .finally(() => {
      setLoading(false);
    });
  }, []);

  const handleDownload = () => {
    if (processedImage) {
      const link = document.createElement('a');
      link.href = processedImage;
      const originalFileName = imageFile.name.split('.').slice(0, -1).join('.');
      link.setAttribute('download', `${originalFileName}_processed.png`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="App">
      <Header />
      <main>
        <Upload onDrop={onDrop} />
        <ImageDisplay
          originalImage={originalImage}
          processedImage={processedImage}
          loading={loading}
          error={error}
          handleDownload={handleDownload}
          imageFile={imageFile}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
