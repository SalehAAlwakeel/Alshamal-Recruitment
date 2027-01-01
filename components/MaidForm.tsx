"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { createMaidAction, updateMaidAction } from "@/app/actions/maids";
import type { Maid } from "@/types/maid";
import { getMaidDisplayId } from "@/lib/utils";
import { countries } from "@/lib/site";
import { shrinkPhoto } from "@/lib/shrinkPhoto";

interface MaidFormProps {
  maid?: Maid | null;
  allMaids?: Maid[];
  onSuccess: () => void;
  onCancel: () => void;
}

const NATIONALITIES = [...countries.map((c) => c.key), "Other"];

export default function MaidForm({
  maid,
  allMaids = [],
  onSuccess,
  onCancel,
}: MaidFormProps) {
  const [formData, setFormData] = useState({
    nationality: "",
    customNationality: "",
  });
  const [photos, setPhotos] = useState<File[]>([]);
  const [existingPhotos, setExistingPhotos] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (maid) {
      // Keep existing data for submission but don't show in form
      setFormData({
        nationality: NATIONALITIES.includes(maid.nationality)
          ? maid.nationality
          : "Other",
        customNationality: NATIONALITIES.includes(maid.nationality)
          ? ""
          : maid.nationality,
      });
      setExistingPhotos(maid.photos);
    } else {
      // For new maids, show all fields
      setFormData({
        nationality: "",
        customNationality: "",
      });
    }
  }, [maid]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append(
        "nationality",
        formData.nationality === "Other"
          ? formData.customNationality
          : formData.nationality
      );

      if (maid) {
        formDataToSend.append("existingPhotos", JSON.stringify(existingPhotos));
      }

      photos.forEach((photo) => {
        formDataToSend.append("photos", photo);
      });

      if (maid) {
        const result = await updateMaidAction(maid.id, formDataToSend);
        if (result.success) {
          onSuccess();
        } else {
          setErrors({ submit: result.error || "The changes were not saved" });
        }
      } else {
        const result = await createMaidAction(formDataToSend);
        if (result.success) {
          onSuccess();
        } else {
          setErrors({ submit: result.error || "The helper was not added" });
        }
      }
    } catch (error: any) {
      setErrors({ submit: error.message || "An error occurred" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = ""; // so the same photo can be chosen again
    if (files.length + existingPhotos.length + photos.length > 5) {
      setErrors({ photos: "You can add up to 5 photos" });
      return;
    }
    try {
      const smaller = await Promise.all(files.map(shrinkPhoto));
      setPhotos((current) => [...current, ...smaller]);
      setErrors({});
    } catch {
      setErrors({
        photos: "This photo could not be opened. Use JPG, PNG or WebP.",
      });
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const removeExistingPhoto = (index: number) => {
    setExistingPhotos(existingPhotos.filter((_, i) => i !== index));
  };

  const totalPhotos = existingPhotos.length + photos.length;
  const canAddMore = totalPhotos < 5;

  const maidDisplayId =
    maid && allMaids.length > 0 ? getMaidDisplayId(maid, allMaids) : null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/60 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white">
        <div className="p-6">
          <h2 className="mb-6 text-2xl font-bold text-primary-800">
            {maid ? "Edit helper" : "Add helper"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Show Helper ID only when editing */}
            {maid && maidDisplayId && (
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Helper ID
                </label>
                <input
                  type="text"
                  value={maidDisplayId}
                  readOnly
                  className="field bg-slate-50"
                />
              </div>
            )}

            {/* Nationality (for both new and existing maids) */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Country <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.nationality}
                onChange={(e) =>
                  setFormData({ ...formData, nationality: e.target.value })
                }
                className="field"
                required
              >
                <option value="">Select...</option>
                {NATIONALITIES.map((nat) => (
                  <option key={nat} value={nat}>
                    {nat}
                  </option>
                ))}
              </select>
              {formData.nationality === "Other" && (
                <input
                  type="text"
                  value={formData.customNationality}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      customNationality: e.target.value,
                    })
                  }
                  placeholder="Enter the country"
                  className="field mt-2"
                  required
                />
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Photos <span className="text-red-500">*</span> (1 to 5)
              </label>
              {existingPhotos.length > 0 && (
                <div className="mb-2">
                  <p className="mb-2 text-sm text-gray-600">Existing photos:</p>
                  <div className="flex flex-wrap gap-2">
                    {existingPhotos.map((photo, index) => (
                      <div key={index} className="relative h-20 w-20">
                        <Image
                          src={photo}
                          alt={`Photo ${index + 1}`}
                          fill
                          className="rounded object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeExistingPhoto(index)}
                          className="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs text-white"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {photos.length > 0 && (
                <div className="mb-2">
                  <p className="mb-2 text-sm text-gray-600">New photos:</p>
                  <div className="flex flex-wrap gap-2">
                    {photos.map((photo, index) => (
                      <div key={index} className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={URL.createObjectURL(photo)}
                          alt={`New photo ${index + 1}`}
                          className="h-20 w-20 rounded object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs text-white"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {canAddMore && (
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  multiple
                  onChange={handlePhotoChange}
                  className="field"
                />
              )}
              {errors.photos && (
                <p className="mt-1 text-sm text-red-500">{errors.photos}</p>
              )}
              {totalPhotos === 0 && (
                <p className="mt-1 text-sm text-red-500">
                  At least one photo is required
                </p>
              )}
            </div>

            {errors.submit && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3">
                <p className="text-sm text-red-700">{errors.submit}</p>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={isSubmitting || totalPhotos === 0}
                className="btn-blue flex-1"
              >
                {isSubmitting
                  ? "Saving..."
                  : maid
                    ? "Save changes"
                    : "Add helper"}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="btn-outline flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
