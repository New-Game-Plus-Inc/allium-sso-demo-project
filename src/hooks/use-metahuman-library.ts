import { useEffect, useState } from "react";
import type { AssetGender, Skull, UserPhoto } from "@alliumcloud/avatar-sso-internal";
import sso from "@/config/sso.config";
import { toastError } from "@/lib/errors";

const fetchPhotos = async () => (await sso.photoGetAll()).data;
const fetchEditableSkulls = async () => (await sso.skullGetAll()).filter((s) => s.editable);

/** The user's source photos and saved (editable) MetaHuman heads. */
export const useMetaHumanLibrary = () => {
  const [photos, setPhotos] = useState<UserPhoto[]>([]);
  const [skulls, setSkulls] = useState<Skull[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    Promise.all([fetchPhotos(), fetchEditableSkulls()])
      .then(([p, s]) => {
        setPhotos(p);
        setSkulls(s);
      })
      .catch(toastError)
      .finally(() => setLoading(false));
  }, []);

  /** Uploads the photos and returns their ids; none if an upload failed. */
  const uploadPhotos = async (files: File[]): Promise<string[]> => {
    setUploading(true);
    try {
      const ids: string[] = [];
      for (const file of files) ids.push(await sso.photoUpload(file));
      setPhotos(await fetchPhotos());
      return ids;
    } catch (error) {
      toastError(error);
      return [];
    } finally {
      setUploading(false);
    }
  };

  const deletePhoto = async (id: string) => {
    try {
      await sso.photoDelete(id);
      setPhotos((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      toastError(error);
    }
  };

  const refreshSkulls = async () => {
    try {
      setSkulls(await fetchEditableSkulls());
    } catch (error) {
      toastError(error);
    }
  };

  const updateSkullGender = async (id: string, gender: AssetGender) => {
    try {
      const updated = await sso.skullUpdate(id, { gender });
      setSkulls((prev) => prev.map((s) => (s.id === id ? { ...s, gender: updated.gender } : s)));
    } catch (error) {
      toastError(error);
    }
  };

  return { photos, skulls, loading, uploading, uploadPhotos, deletePhoto, refreshSkulls, updateSkullGender };
};
