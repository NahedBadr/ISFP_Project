// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { Mobile } from '../../interfaces/mobile';
// import { MobileService } from '../../services/mobile-service';

// @Component({
//   selector: 'app-mobile',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './mobile.component.html',
//   styleUrls: ['./mobile.component.css'],
// })
// export class MobileComponent implements OnInit {
//   products: Mobile[] = [];
//   mobileForm!: FormGroup;
//   isModalOpen = false;
//   currentMobileId: string | null = null;

//   constructor(private mobileservice: MobileService, private fb: FormBuilder) {}

//   ngOnInit(): void {
//     this.loadproducts();
//     this.mobileForm = this.fb.group({
//       name: ['', Validators.required],
//       color: ['', Validators.required],
//       capacity: ['', Validators.required],
//       price: ['', Validators.required],
//       generation: ['', Validators.required],
//       year: ['', Validators.required],
//     });
//   }
//   loadproducts() {
//     this.mobileservice.GetAll().subscribe({
//       next: (res: Mobile[]) => {
//         this.products = res.map((m) => {
//           const raw: any = m.data || {};
//           return {
//             ...m,
//             data: {
//               color: raw.color || raw.Color || raw['Strap Colour'] || 'N/A',
//               capacity: raw.capacity || raw.Capacity || raw['capacity GB'] || 'N/A',
//               price: raw.price || raw.Price || 'N/A',
//               generation: raw.generation || raw.Generation || 'N/A',
//               year: raw.year || raw.Year || 'N/A',
//             },
//           };
//         });
//       },
//       error: (err) => console.error(err),
//     });
//   }

//   openModal() {
//     this.isModalOpen = true;
//   }

//   closeModal() {
//     this.isModalOpen = false;
//     this.mobileForm.reset();
//   }
// onSubmit() {
//   if (this.mobileForm.valid) {
//     const formValue = this.mobileForm.value;

//     const newMobile: Mobile = {
//       name: formValue.name,
//       data: {
//         color: formValue.color,
//         capacity: formValue.capacity,
//         price: 'N/A',
//         generation: 'N/A',
//         year: 'N/A',
//       },
//     };

//     this.mobileservice.create(newMobile).subscribe({
//       next: () => {
//         this.loadproducts(); //
//         this.closeModal();
//       },
//       error: (err) => console.error(err),
//     });
//   }

// openEditModal(mobile: Mobile) {
//   this.isModalOpen = true;
//   this.currentMobileId = mobile.id || null;

//   this.mobileForm.patchValue({
//     name: mobile.name,
//     color: mobile.data.color,
//     capacity: mobile.data.capacity,
//   });
// }

//   openEditModal(mobile: Mobile) {
//     this.isModalOpen = true;
//     this.mobileForm.patchValue({
//       name: mobile.name,
//       color: mobile.data?.color || '',
//       capacity: mobile.data?.capacity || '',
//       price: mobile.data?.price || '',
//       generation: mobile.data?.generation || '',
//       year: mobile.data?.year || '',
//     });
//   }

//   deleteMobile(id?: string) {
//     if (!id) return;

//     this.mobileservice.delete(id).subscribe({
//       next: () => {
//         this.products = this.products.filter((m) => m.id !== id);
//       },
//       error: (err) => console.error(err),
//     });
//   }

//   // onSubmit() {
//   //   if (this.mobileForm.valid) {
//   //     const formValue = this.mobileForm.value;

//   //     const newMobile: Mobile = {
//   //       name: formValue.name,
//   //       data: {
//   //         color: formValue.color,
//   //         capacity: formValue.capacity,
//   //         price: 'N/A',
//   //         generation: 'N/A',
//   //         year: 'N/A',
//   //       },
//   //     };

//   //     this.mobileservice.create(newMobile).subscribe({
//   //       next: (createdMobile: any) => {
//   //         // لو الـ API بيرجع الـ object الجديد
//   //         const normalizedMobile: Mobile = {
//   //           id: createdMobile.id,
//   //           name: createdMobile.name,
//   //           data: {
//   //             color: createdMobile.data?.color || formValue.color,
//   //             capacity: createdMobile.data?.capacity || formValue.capacity,
//   //             price: createdMobile.data?.price || 'N/A',
//   //             generation: createdMobile.data?.generation || 'N/A',
//   //             year: createdMobile.data?.year || 'N/A',
//   //           },
//   //         };

//   //         this.products.push(normalizedMobile); // يضاف مباشرة للكروت
//   //         this.closeModal();
//   //       },
//   //       error: (err) => console.error(err),
//   //     });
//   //   }
//   // }

//   onSubmit() {
//     if (this.mobileForm.valid) {
//       const formValue = this.mobileForm.value;

//       if (this.currentMobileId) {
//         // تعديل
//         const updatedMobile: Mobile = {
//           id: this.currentMobileId,
//           name: formValue.name,
//           data: {
//             color: formValue.color,
//             capacity: formValue.capacity,
//             price: 'N/A',
//             generation: 'N/A',
//             year: 'N/A',
//           },
//         };

//         this.mobileservice.update(this.currentMobileId, updatedMobile).subscribe({
//           next: () => {
//             this.loadproducts();
//             this.closeModal();
//           },
//           error: (err) => console.error(err),
//         });
//       } else {
//         this.mobileservice.create(formValue).subscribe({
//           next: () => {
//             this.loadproducts();
//             this.closeModal();
//           },
//           error: (err) => console.error(err),
//         });
//       }
//     }
//   }
// }

// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { Mobile } from '../../interfaces/mobile';
// import { MobileService } from '../../services/mobile-service';

// @Component({
//   selector: 'app-mobile',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './mobile.component.html',
//   styleUrls: ['./mobile.component.css'],
// })
// export class MobileComponent implements OnInit {
//   products: Mobile[] = [];
//   mobileForm!: FormGroup;
//   isModalOpen = false;
//   isEditMode = false;
//   currentMobileId: string | undefined = undefined;

//   constructor(private mobileservice: MobileService, private fb: FormBuilder) {}

//   ngOnInit(): void {
//     this.loadMobiles();
// @@@@@@
// this.mobileForm = this.fb.group({
//   name: ['', Validators.required],
//   data: this.fb.group({
//     color: [''],
//     capacity: [''],
//     price: [''],
//     generation: [''],
//     year: [''],
//   }),
// });
// @@@@@@@@@2
//   this.mobileForm = this.fb.group({
//     id: [null],
//     name: [''],
//     data: this.fb.group({
//       color: [''],
//       capacity: [''],
//       price: [''],
//       generation: [''],
//       year: [''],
//     }),
//   });
// }

// private normalize(m: Mobile): Mobile {
//   const raw: any = m.data || {};
//   return {
//     ...m,
//     data: {
//       color: raw.color || raw.Color || raw['Strap Colour'] || 'N/A',
//       capacity: raw.capacity || raw.Capacity || raw['capacity GB'] || 'N/A',
//       price: raw.price || raw.Price || 'N/A',
//       generation: raw.generation || raw.Generation || 'N/A',
//       year: raw.year || raw.Year || 'N/A',
//     },
//   };
// }

// private buildPayloadFromForm(): Mobile {
//   const fv = this.mobileForm.value;

//   const data: any = {};
//   if (fv.color) data.color = fv.color;
//   if (fv.capacity) data.capacity = fv.capacity;
//   if (fv.price) data.price = fv.price;
//   if (fv.generation) data.generation = fv.generation;
//   if (fv.year) data.year = fv.year;

//   return { name: fv.name, data };
// }

// loadMobiles() {
//   this.mobileservice.GetAll().subscribe({
//     next: (res: Mobile[]) => {
//       console.log('Response from API:', res);
//       this.products = res.map((m) => this.normalize(m));
//     },
//     error: (err) => console.error(err),
//   });
// }

// openModal() {
//   this.isModalOpen = true;
//   this.isEditMode = false;
//   this.currentMobileId = undefined;

//   this.mobileForm.reset();
// }
// @@@@@@@@@
// openEditModal(mobile: Mobile) {
//   this.isModalOpen = true;
//   this.isEditMode = true;
//   this.currentMobileId = mobile.id;

//   this.mobileForm.patchValue({
//     name: mobile.name,
//     color: mobile.data?.['color'] === 'N/A' ? '' : mobile.data?.['color'],
//     capacity: mobile.data?.['capacity'] === 'N/A' ? '' : mobile.data?.['capacity'],
//     price: mobile.data?.['price'] === 'N/A' ? '' : mobile.data?.['price'],
//     generation: mobile.data?.['generation'] === 'N/A' ? '' : mobile.data?.['generation'],
//     year: mobile.data?.['year'] === 'N/A' ? '' : mobile.data?.['year'],
//   });
// }
// @@@@@@@@@@@
// openEditModal(m: any) {
//   this.isEditMode = true;
//   this.mobileForm.reset();
//   this.mobileForm.patchValue(m);
//   this.isModalOpen = true;
// }

// closeModal() {
//   this.isModalOpen = false;
//   this.isEditMode = false;
//   this.currentMobileId = undefined;

//   this.mobileForm.reset();
// }
// @@@@@@@
// onSubmit() {
//   if (this.mobileForm.invalid) return;

//   const payload = this.buildPayloadFromForm();

//   if (this.isEditMode && this.currentMobileId) {
//     // UPDATE
//     this.mobileservice.update(this.currentMobileId, payload).subscribe({
//       next: (updated: any) => {
//         // عدّلي الليست محليًا بدل ما تعتمدي على getAll
//         const idx = this.products.findIndex((p) => p.id === this.currentMobileId);
//         if (idx > -1)
//           this.products[idx] = this.normalize({ ...payload, id: this.currentMobileId });
//         this.closeModal();
//       },
//       error: (err) => console.error(err),
//     });
//   } else {
//     // CREATE
//     this.mobileservice.create(payload).subscribe({
//       next: (created: any) => {
//         // الـ GET /objects مش هيجيب الجديد، فضيفيه محليًا
//         const createdNormalized = this.normalize({
//           id: created?.id, // الـ API بيرجع id
//           name: payload.name,
//           data: created?.data || payload.data,
//         });
//         this.products = [createdNormalized, ...this.products];
//         this.closeModal();
//       },
//       error: (err) => console.error(err),
//     });
//   }
// }

// onSubmit() {
//   if (this.mobileForm.invalid) return;

//   const formValue = this.mobileForm.value;

//   const mobile: Mobile = {
//     id: this.currentMobileId, // مهم عشان الـ update
//     name: formValue.name,
//     data: {
//       color: formValue.color || 'N/A',
//       capacity: formValue.capacity || 'N/A',
//       price: formValue.price || 'N/A',
//       generation: formValue.generation || 'N/A',
//       year: formValue.year || 'N/A',
//     },
//   };

//   if (this.isEditMode && this.currentMobileId) {
//     this.mobileservice.update(this.currentMobileId, mobile).subscribe({
//       next: () => {
//         this.loadMobiles();
//         this.closeModal();
//       },
//       error: (err) => {
//         console.error('Update failed:', err);
//       },
//     });
//   } else {
//     this.mobileservice.create(mobile).subscribe({
//       next: () => {
//         this.loadMobiles();
//         this.closeModal();
//       },
//       error: (err) => {
//         console.error('Create failed:', err);
//       },
//     });
//   }
// }

// onSubmit() {
//   if (this.mobileForm.invalid) return;

//   const formValue = this.mobileForm.value;

//   const payload: Mobile = {
//     name: formValue.name,
//     data: {
//       color: formValue.data?.color || 'N/A',
//       capacity: formValue.data?.capacity || 'N/A',
//       price: formValue.data?.price || 'N/A',
//       generation: formValue.data?.generation || 'N/A',
//       year: formValue.data?.year || 'N/A',
//     },
//   };

//   if (this.isEditMode && this.currentMobileId) {
//     this.mobileservice.update(this.currentMobileId, payload).subscribe({
//       next: () => {
//         const idx = this.products.findIndex((p) => p.id === this.currentMobileId);
//         if (idx > -1) {
//           this.products[idx] = this.normalize({ ...payload, id: this.currentMobileId });
//         }
//         this.closeModal();
//       },
//       error: (err) => console.error('Update failed:', err),
//     });
//   } else {
//     // CREATE
//     this.mobileservice.create(payload).subscribe({
//       next: (created: any) => {
//         const createdNormalized = this.normalize({
//           id: created?.id,
//           name: payload.name,
//           data: {
//             color: payload.data.color || 'N/A',
//             capacity: payload.data.capacity || 'N/A',
//             price: payload.data.price || 'N/A',
//             generation: payload.data.generation || 'N/A',
//             year: payload.data.year || 'N/A',
//           },
//         });
//         this.products = [createdNormalized, ...this.products];
//         this.closeModal();
//       },
//       error: (err) => console.error(err),
//     });
//   }
// }

// @@@@@@@@@

//   onSubmit() {
//     if (this.mobileForm.invalid) return;

//     const formValue = this.mobileForm.value;

//     const payload: Mobile = {
//       name: formValue.name,
//       data: {
//         color: formValue.data.color || 'N/A',
//         capacity: formValue.data.capacity || 'N/A',
//         price: formValue.data.price || 'N/A',
//         generation: formValue.data.generation || 'N/A',
//         year: formValue.data.year || 'N/A',
//       },
//     };

//     if (this.isEditMode && this.currentMobileId) {
//       this.mobileservice.update(this.currentMobileId, payload).subscribe({
//         next: () => {
//           const idx = this.products.findIndex((p) => p.id === this.currentMobileId);
//           if (idx > -1) {
//             this.products[idx] = this.normalize({ ...payload, id: this.currentMobileId });
//           }

//           this.closeModal();
//         },
//         error: (err) => console.error('Update failed:', err),
//       });
//     } else {
//       this.mobileservice.create(payload).subscribe({
//         next: (created: any) => {
//           const createdNormalized = this.normalize({
//             id: created?.id,
//             ...payload,
//           });
//           this.products = [createdNormalized, ...this.products];

//           this.closeModal();
//         },
//         error: (err) => console.error(err),
//       });
//     }
//   }

//   deleteMobile(id?: string) {
//     if (!id) return;
//     this.mobileservice.delete(id).subscribe({
//       next: () => {
//         this.products = this.products.filter((m) => m.id !== id);
//       },
//       error: (err) => console.error(err),
//     });
//   }
// }

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Mobile } from '../../interfaces/mobile';
import { MobileService } from '../../services/mobile-service';

@Component({
  selector: 'app-mobile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './mobile.component.html',
  styleUrls: ['./mobile.component.css'],
})
export class MobileComponent implements OnInit {
  products: Mobile[] = [];
  mobileForm!: FormGroup;
  isModalOpen = false;
  isEditMode = false;
  currentMobileId: string | undefined = undefined;

  constructor(private mobileservice: MobileService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadMobiles();

    this.mobileForm = this.fb.group({
      id: [null],
      name: [''],
      data: this.fb.group({
        color: [''],
        capacity: [''],
        price: [''],
        generation: [''],
        year: [''],
      }),
    });
  }

  private normalize(m: Mobile): Mobile {
    const raw: any = m.data || {};
    return {
      ...m,
      data: {
        color: raw.color || raw.Color || raw['Strap Colour'] || 'N/A',
        capacity: raw.capacity || raw.Capacity || raw['capacity GB'] || 'N/A',
        price: raw.price || raw.Price || 'N/A',
        generation: raw.generation || raw.Generation || 'N/A',
        year: raw.year || raw.Year || 'N/A',
      },
    };
  }

  private buildPayloadFromForm(): Mobile {
    const fv = this.mobileForm.value;

    const data: any = {
      color: fv.data?.color ?? 'N/A',
      capacity: fv.data?.capacity ?? 'N/A',
      price: fv.data?.price ?? 'N/A',
      generation: fv.data?.generation ?? 'N/A',
      year: fv.data?.year ?? 'N/A',
    };

    return {
      name: fv.name ?? '',
      data,
    };
  }

  loadMobiles() {
    this.mobileservice.GetAll().subscribe({
      next: (res: Mobile[]) => {
        console.log('Response from API:', res);
        this.products = res.map((m) => this.normalize(m));
      },
      error: (err) => console.error(err),
    });
  }

  openModal() {
    this.isModalOpen = true;
    this.isEditMode = false;
    this.currentMobileId = undefined;

    this.mobileForm.reset();
  }

  openEditModal(m: Mobile) {
    this.isEditMode = true;
    this.currentMobileId = m.id; //  هنا تحفظي الـ id
    this.mobileForm.reset();
    this.mobileForm.patchValue(m);
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.isEditMode = false;
    this.currentMobileId = undefined;

    this.mobileForm.reset();
  }

  onSubmit() {
    if (this.mobileForm.invalid) return;

    const formValue = this.mobileForm.value;
    const payload = this.buildPayloadFromForm();

    if (this.isEditMode && this.currentMobileId) {
      this.mobileservice.update(this.currentMobileId, payload).subscribe({
        next: () => {
          const idx = this.products.findIndex((p) => p.id === this.currentMobileId);
          if (idx > -1) {
            this.products[idx] = this.normalize({ ...payload, id: this.currentMobileId });
          }
          this.closeModal();
        },
        error: (err) => console.error('Update failed:', err),
      });
    } else {
      this.mobileservice.create(payload).subscribe({
        next: (created: any) => {
          const createdNormalized = this.normalize({
            id: created?.id,
            ...payload,
          });
          this.products = [createdNormalized, ...this.products];
          this.closeModal();
        },
        error: (err) => console.error(err),
      });
    }
  }

  deleteMobile(id?: string) {
    if (!id) return;
    this.mobileservice.delete(id).subscribe({
      next: () => {
        this.products = this.products.filter((m) => m.id !== id);
      },
      error: (err) => console.error(err),
    });
  }
}
