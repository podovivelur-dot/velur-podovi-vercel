'use client';

import type {ReactNode} from 'react';
import {ArrowLeft} from 'lucide-react';
import {Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger} from '@/components/ui/dialog';

export function PhotoPreview({src, label, children}: {src: string; label: string; children: ReactNode}) {
  return <Dialog>
    <DialogTrigger className="photo-preview-trigger" aria-label={`Uvećajte: ${label}`}>{children}</DialogTrigger>
    <DialogContent className="photo-preview-dialog" showCloseButton={false} aria-describedby={undefined}>
      <div className="photo-preview-heading">
        <DialogClose className="photo-back"><ArrowLeft size={18} aria-hidden="true"/> Nazad</DialogClose>
        <DialogTitle>{label}</DialogTitle>
      </div>
      <img src={src} alt={label}/>
    </DialogContent>
  </Dialog>;
}
