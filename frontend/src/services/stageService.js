import { stages } from '../data/stages.js';

const API_URL = 'http://localhost:3000/stages';
export async function getStages() {
 const response = await fetch(API_URL);
 if (!response.ok) throw new Error('Erreur de chargement');
 return response.json();
}
export async function getStageById(id) {
 const response = await fetch(`${API_URL}/${id}`);
 if (response.status === 404) return null;
 if (!response.ok) throw new Error('Erreur de chargement');
 return response.json();
}
export async function addStage(stage) {
 const response = await fetch(API_URL, {
   method: 'POST',
   headers: { 'Content-Type': 'application/json' },
   body: JSON.stringify(stage),
 });
 if (!response.ok) throw new Error('Erreur lors de l\'ajout du stage');
 const createdStage = await response.json();
 window.location.reload();
 return createdStage;
}
export async function updateStage(id, stage) {
 const response = await fetch(`${API_URL}/${id}`, {
   method: 'PATCH',
   headers: { 'Content-Type': 'application/json' },
   body: JSON.stringify(stage),
 });
 if (!response.ok) throw new Error('Erreur lors de la modification du stage');
 const updatedStage = await response.json();
 window.location.reload();
 return updatedStage;
}
export async function deleteStage(id) {
 const response = await fetch(`${API_URL}/${id}`, {
   method: 'DELETE',
 });
 if (!response.ok) throw new Error('Erreur lors de la suppression du stage');
 const deletedStage = response.status === 204 ? null : await response.json();
 window.location.reload();
 return deletedStage;
}
export async function UpdateStage(id, stage) {
 const response = await fetch(`${API_URL}/${id}`, {
   method: 'PATCH',
   headers: { 'Content-Type': 'application/json' },
   body: JSON.stringify(stage),
 });
 if (!response.ok) throw new Error('Erreur lors de la modification du stage');
 const updatedStage = await response.json();
 window.location.reload();
 return updatedStage;
}