import { SurahJsonObject } from '../types';

export const getSurahNumber = (data: SurahJsonObject): number | undefined => data.surah_number ?? data.nomor_surah;
export const getSurahName = (data: SurahJsonObject): string => data.surah_name ?? data.nama_surah ?? '';
export const getSurahMeaning = (data: SurahJsonObject): string => data.surah_meaning ?? data.arti_nama_surah ?? '';
export const getRevelationPlace = (data: SurahJsonObject): string => data.revelation_place ?? data.tempat_turun ?? '';
export const getAyatCount = (data: SurahJsonObject): number | undefined => data.ayat_count ?? data.verse_count ?? data.jumlah_ayat;
export const getAyat = (data: SurahJsonObject) => data.ayat ?? data.verses ?? [];
