"use client";

import { useState } from 'react';
import ImageUploader from './components/imageUploader';
import IdentificationResult from './components/identificationResult';
import Header from './components/header';
import Footer from './components/footer';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [identificationResult, setIdentificationResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleIdentifyClick = async () => {
    if (!selectedImage) {
      setError('Please select an image first.');
      return;
    }

    setIsLoading(true);
    setError('');
    setIdentificationResult(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulated API delay

      const dummyResponse = {
        name: 'Monstera Deliciosa',
        category: 'Tropical Houseplant',
        confidence: '94%',
        description: 'Known for its iconic split leaves, the Monstera Deliciosa is a popular and relatively easy-to-care-for houseplant.'
      };
      
      setIdentificationResult(dummyResponse);
    } catch (err) {
      setError('Failed to identify the plant. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />

      <main className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <ImageUploader onImageSelect={setSelectedImage} selectedImage={selectedImage} />

            <div className="d-grid gap-2 mt-4">
              <button className="btn btn-success btn-lg" onClick={handleIdentifyClick} disabled={isLoading || !selectedImage}>
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    <span className="ms-2">Identifying...</span>
                  </>
                ) : 'Identify Plant'}
              </button>
            </div>

            {error && <div className="alert alert-danger mt-4">{error}</div>}

            {identificationResult && (
              <IdentificationResult result={identificationResult} />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
