"use client";

export default function ImageUploader({ onImageSelect, selectedImage }) {
  const handleImageChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      onImageSelect(file);
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body text-center">
        <h5 className="card-title mb-3">Upload a Plant Image</h5>
        {selectedImage && (
          <div className="mb-3">
            <img src={URL.createObjectURL(selectedImage)} alt="Plant preview" className="img-fluid rounded" style={{ maxHeight: '300px' }}/>
          </div>
        )}
        <div className="input-group">
          <input type="file" className="form-control" onChange={handleImageChange} accept="image/*" id="plantImageInput" />
          <label className="input-group-text" htmlFor="plantImageInput">Choose file</label>
        </div>
        <small className="form-text text-muted mt-2 d-block">
          Select an image file from your device.
        </small>
      </div>
    </div>
  );
}
