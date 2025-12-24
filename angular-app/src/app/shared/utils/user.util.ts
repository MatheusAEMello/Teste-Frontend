export function getStatusBadgeClass(status: string): string {
  return status === 'active' ? 'bg-success' : 'bg-secondary';
}

export function getStatusLabel(status: string): string {
  return status === 'active' ? 'Ativo' : 'Inativo';
}

export function getGenderLabel(gender: string): string {
  return gender === 'male' ? 'Masculino' : 'Feminino';
}

