import { Injectable } from '@angular/core';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { forkJoin, lastValueFrom, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FileService {
  constructor(private storage: AngularFireStorage) { }

  // Upload multiple files
  async uploadFiles(storagePath: string, files: File[]): Promise<string[]> {

    const uploadPromises = files.map((file, index) => this.uploadFile(storagePath + index, file));
    return Promise.all(uploadPromises);
  }

  // Upload a single file
  private uploadFile(storagePath: string, file: File): Promise<string> {
    const uniqueFilePath = `${storagePath}${Date.now()}`;  // Ensure unique path
    const fileRef = this.storage.ref(uniqueFilePath);
    const uploadTask = this.storage.upload(uniqueFilePath, file);
    return new Promise((resolve, reject) => {
      uploadTask.snapshotChanges().subscribe({
        complete: async () => {
          try {
            const downloadURL = await lastValueFrom(fileRef.getDownloadURL());
            resolve(downloadURL);
          } catch (error) {
            reject(error);
          }
        },
        error: (error) => reject(error),
      });
    });
  }

  // Delete multiple files
  async deleteFiles(filePaths: string[]): Promise<void[]> {
    const deletePromises = filePaths.map((path) => this.deleteFile(path));
    return Promise.all(deletePromises);
  }

  // Delete a single file
  deleteFile(filePath: string): Promise<void> {
    const fileRef = this.storage.refFromURL(filePath);
    return lastValueFrom(fileRef.delete());
  }

  getImageUrls(paths: string[]): Observable<string[]> {
    const urlObservables = paths.map(path => this.storage.ref(path).getDownloadURL());
    return forkJoin(urlObservables); // Combines all observables into one
  }

  // async deleteFolder(folderPath: string): Promise<void> {
  //   const folderRef = this.storage.ref(folderPath);
  //   const listResult = await lastValueFrom(folderRef.listAll());

  //   // Delete all items (files and folders) under the specified folder
  //   const deletePromises = listResult.items.map(item => item.delete());
  //   await Promise.all(deletePromises);

  //   // Finally, delete the folder itself
  //   // await lastValueFrom(folderRef.delete());
  // }

}
