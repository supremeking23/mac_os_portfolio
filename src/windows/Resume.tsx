import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import { Download } from "lucide-react";
import { useState } from "react";
import type { SyntheticEvent } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { assetUrl } from "#utils/assets";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
).toString();

const stopWindowDrag = (event: SyntheticEvent<HTMLElement>) => {
    event.stopPropagation();
};

const Resume = () => {
    const [pageCount, setPageCount] = useState(0);

    return (
        <>
            <div id="window-header">
                <WindowControls target="resume" />
                <h2>Resume.pdf</h2>
                <a
                    href={assetUrl("/files/resume.pdf")}
                    download
                    title="Download resume"
                    aria-label="Download resume"
                    onPointerDown={stopWindowDrag}
                    onMouseDown={stopWindowDrag}
                    onTouchStart={stopWindowDrag}
                    onClick={stopWindowDrag}
                >
                    <Download size={18} aria-hidden="true" />
                </a>
            </div>

            <div className="resume-content">
                <Document
                    file={assetUrl("/files/resume.pdf")}
                    onLoadSuccess={({ numPages }) => setPageCount(numPages)}
                >
                    {Array.from({ length: pageCount }, (_, index) => (
                        <Page key={index + 1} pageNumber={index + 1} width={700} />
                    ))}
                </Document>
            </div>
        </>
    );
};

const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;
