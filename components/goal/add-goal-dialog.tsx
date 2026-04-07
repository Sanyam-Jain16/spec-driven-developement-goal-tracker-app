"use client";

import { useState } from "react";
import type { CreateGoalPayload } from "@/types/goal";
import { isDateTodayOrFuture } from "@/lib/date-utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface AddGoalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (payload: CreateGoalPayload) => void;
}

interface FormState {
  title: string;
  endDate: string;
  titleError: string;
  dateError: string;
}

const EMPTY_FORM: FormState = {
  title: "",
  endDate: "",
  titleError: "",
  dateError: "",
};

export default function AddGoalDialog({
  open,
  onOpenChange,
  onCreate,
}: AddGoalDialogProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  function resetAndClose(nextOpen: boolean) {
    if (!nextOpen) setForm(EMPTY_FORM);
    onOpenChange(nextOpen);
  }

  function validateTitle(value: string): string {
    if (!value.trim()) return "Goal title is required.";
    if (value.trim().length > 120)
      return "Title must be 120 characters or fewer.";
    return "";
  }

  function validateDate(value: string): string {
    if (!value) return "Please pick an end date.";
    if (!isDateTodayOrFuture(value))
      return "End date must be today or a future date.";
    return "";
  }

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      title: value,
      titleError: validateTitle(value),
    }));
  }

  function handleDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      endDate: value,
      dateError: validateDate(value),
    }));
  }

  const isValid =
    form.title.trim().length > 0 &&
    form.title.trim().length <= 120 &&
    Boolean(form.endDate) &&
    isDateTodayOrFuture(form.endDate);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const titleErr = validateTitle(form.title);
    const dateErr = validateDate(form.endDate);
    if (titleErr || dateErr) {
      setForm((prev) => ({
        ...prev,
        titleError: titleErr,
        dateError: dateErr,
      }));
      return;
    }
    onCreate({ title: form.title.trim(), endDate: form.endDate });
    setForm(EMPTY_FORM);
  }

  return (
    <Dialog open={open} onOpenChange={resetAndClose}>
      <DialogContent className="sm:max-w-md" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Add New Goal</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-5 py-2">
            {/* Title field */}
            <div className="space-y-1.5">
              <Label htmlFor="goal-title">
                Goal title <span aria-hidden="true">*</span>
              </Label>
              <Input
                id="goal-title"
                type="text"
                placeholder="e.g. Learn TypeScript"
                value={form.title}
                onChange={handleTitleChange}
                aria-required="true"
                aria-invalid={Boolean(form.titleError)}
                aria-describedby={form.titleError ? "title-error" : undefined}
                maxLength={120}
              />
              {form.titleError && (
                <p
                  id="title-error"
                  role="alert"
                  className="text-sm text-doit-error-fg"
                >
                  {form.titleError}
                </p>
              )}
            </div>

            {/* End date field */}
            <div className="space-y-1.5">
              <Label htmlFor="goal-date">
                End date <span aria-hidden="true">*</span>
              </Label>
              <Input
                id="goal-date"
                type="date"
                value={form.endDate}
                onChange={handleDateChange}
                min={new Date().toISOString().split("T")[0]}
                aria-required="true"
                aria-invalid={Boolean(form.dateError)}
                aria-describedby={form.dateError ? "date-error" : undefined}
              />
              {form.dateError && (
                <p
                  id="date-error"
                  role="alert"
                  className="text-sm text-doit-error-fg"
                >
                  {form.dateError}
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="mt-4 gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => resetAndClose(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!isValid}>
              Create Goal
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
