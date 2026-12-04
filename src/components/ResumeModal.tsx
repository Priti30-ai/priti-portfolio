import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Download, ExternalLink, FileText } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ResumeModal = ({ open, onOpenChange }: ResumeModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-card border-border">
        <div className="p-5 sm:p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 pr-12">
          <DialogHeader className="text-left">
            <DialogTitle className="flex items-center gap-2 text-lg sm:text-xl font-display">
              <FileText size={18} className="text-primary" />
              <span>{PROFILE.fullName} — Resume</span>
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
              Previewing {PROFILE.resumePath}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-secondary text-xs sm:text-sm font-medium text-foreground hover:border-primary/50 transition-colors"
            >
              <ExternalLink size={14} />
              <span>Open Tab</span>
            </a>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg gradient-bg text-primary-foreground text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="bg-secondary/40 h-[72vh] w-full">
          <iframe
            src={PROFILE.resumePath}
            title="Priti Ahire Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResumeModal;
