import { useDropzone } from 'react-dropzone';
import styles from './Upload.module.css';

const Upload = ({ onDrop }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: 'image/*',
  });

  return (
    <div {...getRootProps({ className: `${styles.dropzone} ${isDragActive ? styles.active : ''}` })}>
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the files here ...</p>
      ) : (
        <div className={styles.uploadPrompt}>
          <button className={styles.uploadButton}>Upload an Image</button>
          <p>or drag and drop a file</p>
        </div>
      )}
    </div>
  );
};

export default Upload;
