"use client"

import { useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const grades = ["Nursery", "LKG", "UKG", "Grade 1", "Grade 2", "Grade 3"]
const control = "h-11 rounded-[10px]"

const initialData = {
    fullName: "",
    dob: "",
    gender: "",
    photo: null as File | null,
    parentName: "",
    relationship: "",
    phone: "",
    email: "",
    address: "",
    gradeApplying: "",
    currentSchool: "",
}
type TextField = Exclude<keyof typeof initialData, "photo">

const Optional = () => <span className="font-normal text-muted-foreground">Optional</span>

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="min-w-0 space-y-5 p-5 sm:p-8">
        <h3 className="text-xl font-semibold">{title}</h3>
        {children}
    </div>
)

const AdmissionForm = () => {
    const [formData, setFormData] = useState(initialData)
    const [preview, setPreview] = useState("")
    const [formKey, setFormKey] = useState(0)

    const set = (name: keyof typeof initialData, value: string | File | null) =>
        setFormData((prev) => ({ ...prev, [name]: value }))

    const field = (name: TextField) => ({
        id: name,
        name,
        value: formData[name],
        className: control,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(name, e.target.value),
    })

    const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null
        if (preview) URL.revokeObjectURL(preview)
        setPreview(file ? URL.createObjectURL(file) : "")
        set("photo", file)
    }

    const choices = (name: "gender" | "relationship", legend: string, options: string[]) => (
        <fieldset>
            <legend className="mb-2 text-sm font-medium">{legend}</legend>
            <div className="grid grid-cols-3 gap-1 rounded-[10px] bg-muted p-1">
                {options.map((option) => (
                    <label key={option} className="relative cursor-pointer">
                        <input
                            type="radio"
                            name={name}
                            value={option}
                            required
                            checked={formData[name] === option}
                            onChange={() => set(name, option)}
                            className="peer absolute inset-0 opacity-0"
                        />
                        <span className="pointer-events-none relative block rounded-md bg-background py-2 text-center text-sm peer-checked:bg-blue-700 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-blue-400">
                            {option}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    )

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log(formData)
        toast.success("Admission application submitted successfully!")
        setFormData(initialData)
        setPreview("")
        setFormKey((k) => k + 1)
    }

    return (
        <form key={formKey} onSubmit={handleSubmit} className="mt-8 w-full rounded-2xl border bg-card lg:mt-12">
            <div className="grid divide-y lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                <Section title="Student">
                    <div>
                        <p className="mb-2 text-sm font-medium">Photo of student</p>
                        <label className="relative flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-blue-300 bg-blue-50/60 p-3.5 focus-within:ring-2 focus-within:ring-blue-400 dark:bg-blue-950/20">
                            <input type="file" accept="image/png,image/jpeg" required onChange={handlePhoto} className="absolute inset-0 cursor-pointer opacity-0" />
                            {preview ? (
                                <img src={preview} alt="Selected student photo" className="h-18 w-14 shrink-0 rounded-lg object-cover" />
                            ) : (
                                <span className="h-18 w-14 shrink-0 rounded-lg bg-blue-100 dark:bg-blue-900/40" />
                            )}
                            <span className="min-w-0">
                                <span className="block truncate font-semibold text-blue-700">
                                    {formData.photo?.name ?? "Upload a photo"}
                                </span>
                                <span className="text-xs text-muted-foreground">Passport size, JPG or PNG</span>
                            </span>
                        </label>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="fullName">Full name</Label>
                        <Input {...field("fullName")} placeholder="Student’s full name" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="dob">Date of birth</Label>
                        <Input {...field("dob")} type="date" required />
                    </div>
                    {choices("gender", "Gender", ["Male", "Female", "Other"])}
                </Section>

                <Section title="Parent or guardian">
                    <div className="space-y-2">
                        <Label htmlFor="parentName">Full name</Label>
                        <Input {...field("parentName")} placeholder="Parent or guardian’s name" required />
                    </div>
                    {choices("relationship", "Relationship", ["Father", "Mother", "Other"])}
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone number</Label>
                        <Input {...field("phone")} type="tel" placeholder="98XXXXXXXX" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email address <Optional /></Label>
                        <Input {...field("email")} type="email" placeholder="name@example.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="address">Home address</Label>
                        <Input {...field("address")} placeholder="Ghorahi, Narayanpur" required />
                    </div>
                </Section>

                <Section title="Academics">
                    <div className="space-y-2">
                        <Label>Grade applying for</Label>
                        <Select required name="gradeApplying" onValueChange={(value) => set("gradeApplying", value as string)}>
                            <SelectTrigger className="h-11! w-full rounded-[10px]">
                                <SelectValue placeholder="Select grade" />
                            </SelectTrigger>
                            <SelectContent>
                                {grades.map((grade) => (
                                    <SelectItem key={grade} value={grade}>{grade}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="currentSchool">Current school <Optional /></Label>
                        <Input {...field("currentSchool")} placeholder="School name" />
                    </div>
                </Section>
            </div>

            <div className="flex flex-col gap-4 border-t p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <p className="text-sm text-muted-foreground">All fields are required unless marked optional.</p>
                <Button type="submit" className="h-12 w-full rounded-[10px] bg-blue-700 px-8 text-white hover:bg-blue-600 sm:w-auto">
                    Submit application
                </Button>
            </div>
        </form>
    )
}

export default AdmissionForm