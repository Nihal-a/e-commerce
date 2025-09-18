import React from "react";
import "./FileUploader.css";

const FileUploader = ({ id, onChange, multiple ,heading}) => {
  return (
    <div className="fileuploader">
     
      <label htmlFor={id} className={`custom-file-upload ${id}`}>
        <i className="bi bi-upload"></i>
        <p> {heading} </p>
        <small>PNG, JPG up to 10MB</small>
      </label>
      <input id={id} multiple={multiple} type="file" onChange={onChange} />
    </div>
  );
};

export default FileUploader;
