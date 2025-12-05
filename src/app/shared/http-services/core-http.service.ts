import {HttpClient, HttpErrorResponse, HttpHeaders} from '@angular/common/http';
import {AuthService} from '../services/auth.service';
import {catchError, delay, Observable, tap, throwError} from 'rxjs';
import {commonErrors} from '../constants/common-errors';
import {CommonErrorService} from '../services/common-error.service';

export class CoreHttpService {
  constructor(
    public authService: AuthService,
    public commonErrorService: CommonErrorService,
    public httpClient: HttpClient,
  ) {}

  public getHeaders(): HttpHeaders {
    const token = this.authService.getAuthToken();
    return new HttpHeaders({
      'Cache-Control': 'no-cache',
      'Content-Type': 'application/json',
      Authorization: !token ? '' : `Bearer ${token}`,
    });
  }

  get<T>(url: string, errorMock?: any): Observable<T> {
    return this.httpClient.get<T>(url, { headers: this.getHeaders() }).pipe(
      // TODO: mock delay
      delay(500),
      tap(() => {
        if (!!errorMock)
        throw new HttpErrorResponse(errorMock);
      }),
      catchError(error => {
        if (error.status >= 500) {
          this.commonErrorService.setCommonError(commonErrors[error.status] || commonErrors[500]);
        }
        return throwError(() => error);
      })
    )
  }
}
