import { FileText, Upload, X } from 'lucide-react';

const formatSize = (size) => `${(size / (1024 * 1024)).toFixed(2)} MB`;

export default function ReportUploadField({
  id,
  label,
  hint,
  files,
  multiple = false,
  required = false,
  onChange,
  onRemove
}) {
  return (
    <div className="report-upload-field">
      <label className="report-upload-label" htmlFor={id}>
        <Upload size={17} />
        <span>{label}{required && <span className="required-mark"> *</span>}</span>
      </label>
      <p className="field-hint">{hint}</p>
      <input
        id={id}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
        multiple={multiple}
        required={required && files.length === 0}
        onChange={onChange}
      />
      {files.length > 0 && (
        <ul className="selected-files">
          {files.map((file, index) => (
            <li key={`${file.name}-${file.lastModified}`}>
              <FileText size={17} />
              <span><strong>{file.name}</strong><small>{formatSize(file.size)}</small></span>
              <button type="button" aria-label={`Remove ${file.name}`} onClick={() => onRemove(index)}><X size={16} /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
