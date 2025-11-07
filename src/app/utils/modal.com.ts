import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupabaseService } from '../../api/supabase';

@Component({
  selector: 'app-modal-default',
  standalone: true,
  imports: [CommonModule],
  templateUrl: '../templates/modal.html',
  styleUrls: ['../styles/modal.css']
})
export class ModalDefaultComponent implements OnChanges {
  @Input() open = false;
  @Output() close = new EventEmitter<void>();

  categorias: any[] = [];

  constructor(private supabaseService: SupabaseService) {}

  async ngOnChanges() {
    if (this.open) {
      try {
        this.categorias = await this.supabaseService.categorias.obtener();
      } catch (err) {
        console.error('Error al obtener categorías:', err);
      }
    }
  }

  onOverlayClick() {
    this.close.emit();
  }

  onCloseClick() {
    this.close.emit();
  }
}
