export const MIN_MINUTES = 15;
export const DEFAULT_MAX_MINUTES = 120;
export const MAI_MAX_MINUTES = 240;

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export function getMaxMinutes(roomName) {
  return roomName === 'Phòng Mai' ? MAI_MAX_MINUTES : DEFAULT_MAX_MINUTES;
}

export function checkDuration(startTime, endTime, roomName) {
  const length = toMinutes(endTime) - toMinutes(startTime);
  if (length < MIN_MINUTES) return 'Mỗi lịch cần dài ít nhất 15 phút';
  const maxMinutes = getMaxMinutes(roomName);
  if (length > maxMinutes) {
    return maxMinutes === MAI_MAX_MINUTES
      ? 'Mỗi lịch dài tối đa 4 giờ'
      : 'Mỗi lịch dài tối đa 2 giờ';
  }
  return null;
}
