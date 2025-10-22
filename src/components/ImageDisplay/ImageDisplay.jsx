import Spinner from '../Spinner/Spinner';
import styles from './ImageDisplay.module.css';

const ImageDisplay = ({ originalImage, processedImage, loading, error, handleDownload }) => {
  return (
    <div className={styles.imageDisplayContainer}>
      {error && <p className={styles.error}>{error}</p>}
      
      <div className={`${styles.imagesWrapper} ${processedImage ? styles.sideBySide : ''}`}>
        {originalImage && (
          <div className={`${styles.imageContainer} ${loading ? styles.loading : ''}`}>
            <img src={originalImage} alt="Original" className={styles.previewImage} />
            {loading && (
              <div className={styles.overlay}>
                <Spinner />
              </div>
            )}
          </div>
        )}

        {processedImage && (
          <div className={`${styles.imageContainer} ${styles.processedContainer}`}>
            <img src={processedImage} alt="Processed" className={styles.previewImage} />
            <button onClick={handleDownload} className={styles.downloadBtn}>
              Download
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageDisplay;
