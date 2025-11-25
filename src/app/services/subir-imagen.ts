import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';
import { Prediction } from '../types/types';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SubirImagen {
  private predictionAdmin = new BehaviorSubject<Prediction[]|null>(null)
  private loadingSubject = new BehaviorSubject<boolean>(false)
  private errorSubject = new BehaviorSubject<string|null>(null)


  prediccion$ = this.predictionAdmin.asObservable()
  loading$ = this.loadingSubject.asObservable()
  error$ = this.errorSubject.asObservable()

  constructor(private http: HttpClient){}

  uploadImage ( file: File, uploadImage : string): Observable<Prediction[]>{
    const formDate = new FormData;
    formDate.append('file', file);

    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    return this.http.post<Prediction[]>(uploadImage, formDate).pipe(
      tap((predictions)=>{
        this.predictionAdmin.next(predictions);
        this.loadingSubject.next(false)
      }),
      catchError(this.handleError)
    )
  }
  private handleError = (error: HttpErrorResponse)=>{
    this.loadingSubject.next(false);
    let errorMessage = "Algun error a ocurrido"
    if (error.error instanceof ErrorEvent){
      errorMessage = `Error: ${error.error.message}`
    }else{
      errorMessage = `Error code : ${error.status}/nMesaje : ${error.message}`
    }
    this.errorSubject.next(errorMessage)
    return throwError (()=> new Error (errorMessage))
  }
}
