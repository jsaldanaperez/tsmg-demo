import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('weather forecast demo', () => {
  it('loads and displays the forecast through the generated client and interceptor', () => {
    TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.textContent).toContain('Get weather forecast');
    button.click();
    fixture.detectChanges();
    expect(button.disabled).toBe(true);
    const http = TestBed.inject(HttpTestingController);
    const request = http.expectOne('http://localhost:5000/weatherforecast/');
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Content-Type')).toBe('application/json');
    request.flush([{ summary: 'Sunny' }]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Sunny');
    expect(button.disabled).toBe(false);
    http.verify();
  });
});
