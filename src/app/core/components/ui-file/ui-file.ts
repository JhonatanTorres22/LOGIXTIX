import { Component, ElementRef, forwardRef, ViewChild } from '@angular/core';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';
import { AlertService } from 'src/app/demo/services/alert.service';
import { SharedModule } from 'src/app/demo/shared/shared.module';
import { UiButtonComponent } from '../ui-button/ui-button.component';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
@Component({
  selector: 'app-ui-file',
  imports: [SharedModule, UiButtonComponent],
  templateUrl: './ui-file.html',
  styleUrl: './ui-file.scss',
    providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiFile),
      multi: true,
    }
  ]
})
export class UiFile {
  constructor(
    private alerta: AlertService
  ){}
    @ViewChild('pdfCanvas') pdfCanvasRef!: ElementRef<HTMLCanvasElement>;

  file: File | null = null;
  isDragOver = false;

  // ==== ControlValueAccessor APIs ====
  onChange: any = () => {};
  onTouched: any = () => {};
  disabled = false;

  writeValue(value: File | null): void {
    if (!value) {
      this.removeFile();
      return;
    }
    this.setFile(value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
  // ====================================

  onFileSelected(event: Event) {
    if (this.disabled) return;

    const input = event.target as HTMLInputElement;
    const selectedFile = input.files?.[0];

    if (selectedFile && selectedFile.type === 'application/pdf') {
      this.setFile(selectedFile);
      this.onChange(selectedFile); // <-- Notificar a Angular Forms
    } else {
      this.alerta.showAlert('Solo se permiten archivos PDF', 'warning');
    }
  }

  setFile(file: File) {
    this.file = file;
    setTimeout(() => this.renderPDF(file), 0);
  }

  async renderPDF(file: File) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const page = await pdf.getPage(1);

    const viewport = page.getViewport({ scale: 0.3 });
    const canvas = this.pdfCanvasRef.nativeElement;
    const context = canvas.getContext('2d')!;

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    await page.render({ canvasContext: context, viewport }).promise;
  }

  removeFile() {
    this.file = null;
    this.onChange(null);  // <-- notificar que se removió

    const canvas = this.pdfCanvasRef?.nativeElement;
    if (canvas) {
      const ctx = canvas.getContext('2d')!;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;

    if (this.disabled) return;

    const droppedFile = event.dataTransfer?.files?.[0];

    if (droppedFile && droppedFile.type === 'application/pdf') {
      this.setFile(droppedFile);
      this.onChange(droppedFile);
    } else {
      this.alerta.showAlert('Solo se permiten archivos PDF', 'warning');
    }
  }
}
