import { useEffect, useRef } from "react";
import { ChevronDown, Download, FileText } from "lucide-react";
import { CV_OPTIONS } from "../lib/cv";
import { Button } from "./ui/button";

export default function CVPicker({ label, downloadLabel }) {
  const pickerRef = useRef(null);
  const close = () => pickerRef.current?.removeAttribute("open");

  useEffect(() => {
    const closeOutside = (event) => {
      if (!pickerRef.current?.contains(event.target)) {
        pickerRef.current?.removeAttribute("open");
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <details
      ref={pickerRef}
      className="cv-picker"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.removeAttribute("open");
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          close();
          pickerRef.current.querySelector("summary").focus();
        }
      }}
    >
      <Button as="summary" variant="outline" className="cv-picker__trigger">
        <FileText size={18} aria-hidden="true" />
        {label}
        <ChevronDown className="cv-picker__chevron" size={16} aria-hidden="true" />
      </Button>
      <div className="cv-picker__options">
        {CV_OPTIONS.map((cv) => (
          <div className="cv-picker__option" key={cv.language}>
            <a
              href={cv.url}
              hrefLang={cv.language}
              target="_blank"
              rel="noreferrer"
              aria-label={`${label} · ${cv.label} (PDF)`}
              onClick={close}
            >
              {cv.label}
            </a>
            <a
              className="cv-picker__download"
              href={cv.url}
              hrefLang={cv.language}
              download={cv.filename}
              aria-label={`${downloadLabel} · ${cv.label} (PDF)`}
              title={downloadLabel}
              onClick={close}
            >
              <Download size={18} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </details>
  );
}
