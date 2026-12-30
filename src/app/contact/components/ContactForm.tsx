"use client"

import { useState, type FormEvent } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

const MAX_WORDS = 500

// Values must match SUBJECTS on the backend
const items = [
    { label: "ADMISSIONS INQUIRY", value: "admissions_inquiry" },
    { label: "GENERAL FEEDBACK", value: "general_feedback" },
    { label: "ACADEMIC QUESTION", value: "academic_question" },
    { label: "OTHER", value: "other" },
]

const ContactForm = () => {
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("")
    const [subject, setSubject] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const wordCount = message.trim().split(/\s+/).filter(Boolean).length

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!fullName.trim() || !phone.trim() || !email.trim() || !message.trim()) {
            toast.error("Please fill in all required fields.")
            return
        }

        if (!subject) {
            toast.error("Please select a subject.")
            return
        }

        if (wordCount > MAX_WORDS) {
            toast.error(`Message cannot exceed ${MAX_WORDS} words.`)
            return
        }

        setIsSubmitting(true)
        const toastId = toast.loading("Sending your message...")

        try {
            // Change the URL if your route.ts is in a different folder
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName: fullName.trim(),
                    phoneNumber: phone.trim(),
                    email: email.trim().toLowerCase(),
                    subject,
                    message: message.trim(),
                }),
            })

            const data = await res.json()

            if (!res.ok) {
                toast.error(data.message ?? data.error ?? "Something went wrong", { id: toastId })
                return
            }

            toast.success(data.message ?? "Message sent successfully!", { id: toastId })
            setFullName("")
            setEmail("")
            setPhone("")
            setMessage("")
            setSubject(null)
        } catch {
            toast.error("Something went wrong. Please try again.", { id: toastId })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Contact us directly</CardTitle>
                <CardDescription>
                    Have a question or need assistance? Fill out the form below, and our team will get back to you shortly.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-6">

                        {/* Name  & Phone*/}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="fullName">Full Name</Label>
                                <Input
                                    id="fullName"
                                    type="text"
                                    placeholder="John Doe"
                                    value={fullName}
                                    onChange={(event) => setFullName(event.target.value)}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="123-456-7890"
                                    value={phone}
                                    onChange={(event) => setPhone(event.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="m@example.com"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                            />
                        </div>

                        {/* Subject */}
                        <div className="grid gap-2">
                            <Label htmlFor="subject">Subject</Label>

                            <Select items={items} value={subject} onValueChange={(val) => setSubject(val)}>
                                <SelectTrigger id="subject" className="w-full">
                                    <SelectValue placeholder="Select a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Subject</SelectLabel>
                                        {items.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Message */}
                        <div className="grid gap-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea
                                style={{ resize: "none" }}
                                className="h-36"
                                id="message"
                                placeholder="Type your message here."
                                value={message}
                                onChange={(event) => setMessage(event.target.value)}
                                required
                            />
                            <p className={`text-right text-xs ${wordCount > MAX_WORDS ? "text-red-600" : "text-muted-foreground"}`}>
                                {wordCount}/{MAX_WORDS} words
                            </p>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-14 mt-6 bg-blue-700 hover:bg-blue-600"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Sending...
                            </>
                        ) : (
                            "Send Message"
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}

export default ContactForm