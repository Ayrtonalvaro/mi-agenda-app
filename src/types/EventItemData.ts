export interface EventItemData {
  id: string;          
  title: string;       
  date: string;        
  description: string; 
  time: string;
  imageUri?: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  contactName?: string;
  contactPhone?: string;
  calendarEventId?: string;
}