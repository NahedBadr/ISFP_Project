// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { Imovie } from '../../interfaces/imovie';
// import { MovieService } from '../../services/movie-service';
// import { MatSnackBar } from '@angular/material/snack-bar';
// @Component({
//   selector: 'app-search-movie',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './searchmovie.component.html',
//   styleUrls: ['./searchmovie.component.css'],
// })
// export class SearchMovieComponent implements OnInit {
//   movieForm!: FormGroup;
//   movie: Imovie | null = null;

//   error = '';
//   loading = false;
//   // snackbar inject
//   constructor(
//     private fb: FormBuilder,
//     private movieService: MovieService,
//     private snackBar: MatSnackBar
//   ) {}

//   ngOnInit(): void {
//     this.movieForm = this.fb.group({
//       title: ['', Validators.required],
//     });
//   }

//   getMovie(): void {
//     this.error = '';

//     const title = this.movieForm.get('title')?.value?.trim();
//     this.loading = true;

//     this.movieService.getMovieByTitle(title).subscribe({
//       next: (res) => {
//         this.movie = res;
//         this.loading = false;
//         this.snackBar.open('worked succesfully', 'close', {
//           duration: 3000,
//           verticalPosition: 'top',
//           horizontalPosition: 'center',
//         });
//       },

//       error: (err) => {
//         console.error(err);
//         this.snackBar.open('something wrong', 'okay', {
//           duration: 3000,
//           verticalPosition: 'top',
//           horizontalPosition: 'center',
//         });
//       },
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Imovie } from '../../interfaces/imovie';
import { MovieService } from '../../services/movie-service';
import { LoadingService } from '../../services/loading-service';
import { SnackbarService } from '../../services/snackbar-service';
import { Observable } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-search-movie',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule],
  templateUrl: './searchmovie.component.html',
  styleUrls: ['./searchmovie.component.css'],
})
export class SearchMovieComponent implements OnInit {
  movieForm!: FormGroup;
  movie: Imovie | null = null;
  error = '';
  loading$!: Observable<boolean>;

  constructor(
    private fb: FormBuilder,
    private movieService: MovieService,
    private loadingService: LoadingService,
    private snackbarService: SnackbarService
  ) {}

  ngOnInit(): void {
    this.movieForm = this.fb.group({
      title: ['', Validators.required],
      year: ['', [Validators.pattern(/^\d{4}$/)]],
    });
    this.loading$ = this.loadingService.loadingobservable;
  }

  getMovie(): void {
    this.error = '';
    const title = this.movieForm.get('title')?.value?.trim();
    const year = this.movieForm.get('year')?.value?.trim();
    const plot = this.movieForm.get('plot')?.value as 'short' | 'full';

    this.movieService.getMovieByTitle(title, year, plot).subscribe({
      next: (res) => {
        if (res.Response === 'False') {
          this.snackbarService.show('No movie found with this title/year');
          this.movie = null;
          return;
        }

        if (title && res.Title !== title) {
          this.snackbarService.show('No movie found with this title/year');
          this.movie = null;
        }

        if (year && res.Year !== year) {
          this.snackbarService.show('No movie found with this title/year');
          this.movie = null;
        }

        {
          this.movie = res;
          this.snackbarService.show('Movie loaded successfully');
        }
      },
      error: (err) => {
        this.snackbarService.show('something wrong');
        console.error(err);
      },
    });
  }

  //   this.movieService.getMovie(title, year, plot).subscribe({
  //     next: (res) => {
  //       this.movie = res;
  //       this.snackbarService.show('loading successfully');
  //     },
  //     error: (err) => {
  //       this.error = 'Something went wrong';
  //       console.error(err);
  //     },
  //   });
  // }
}

// this.movieService.getMovieByTitle(title).subscribe({
//       next: (res) => {
//         this.movie = res;
//         this.loading = false;
//         this.snackBar.open('worked succesfully', 'close', {
//           duration: 3000,
//           verticalPosition: 'top',
//           horizontalPosition: 'center',
//         });
//       },

//       error: (err) => {
//         console.error(err);
//         this.snackBar.open('something wrong', 'okay', {
//           duration: 3000,
//           verticalPosition: 'top',
//           horizontalPosition: 'center',
//         });
//       },
//     });
//   }
// }
