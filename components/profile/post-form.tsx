"use client"

import { useState } from "react"
import { ImagePlus, Smile, MapPin, Globe, Users, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { profileRepo } from "@/lib/repo/profile"
import { useToast } from "@/hooks/use-toast"
import type { UserProfile } from "@/types"

interface PostFormProps {
  currentProfile: UserProfile
  onPostCreated?: () => void
}

export function PostForm({ currentProfile, onPostCreated }: PostFormProps) {
  const [content, setContent] = useState("")
  const [visibility, setVisibility] = useState<"public" | "friends" | "private">("public")
  const [images, setImages] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const newImages: string[] = []

    files.forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        newImages.push(reader.result as string)
        if (newImages.length === files.length) {
          setImages(prev => [...prev, ...newImages])
        }
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const extractTags = (text: string): string[] => {
    const hashtagRegex = /#(\w+)/g
    const matches = text.match(hashtagRegex)
    return matches ? matches.map(tag => tag.substring(1)) : []
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!content.trim() && images.length === 0) {
      toast({
        title: "Contenu requis",
        description: "Veuillez ajouter du texte ou une image",
        variant: "destructive"
      })
      return
    }

    setIsSubmitting(true)

    try {
      const tags = extractTags(content)
      const post = profileRepo.createPost(content, {
        images: images.length > 0 ? images : undefined,
        visibility,
        tags: tags.length > 0 ? tags : undefined,
        type: images.length > 0 ? 'image' : 'text'
      })

      toast({
        title: "Publication créée!",
        description: "Votre publication a été partagée avec succès",
      })

      // Reset form
      setContent("")
      setImages([])
      setVisibility("public")
      onPostCreated?.()
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de créer la publication",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const visibilityIcons = {
    public: Globe,
    friends: Users,
    private: Lock
  }

  const VisibilityIcon = visibilityIcons[visibility]

  return (
    <Card className="border-0 shadow-md">
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="Quoi de neuf ? Partagez avec la communauté..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[100px] rounded-xl resize-none"
            maxLength={500}
          />
          
          {/* Character count */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{content.length}/500 caractères</span>
            {extractTags(content).length > 0 && (
              <div className="flex gap-1">
                {extractTags(content).map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Image preview */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {images.map((image, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                  <img
                    src={image}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-red-500 text-foreground rounded-full p-1 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center gap-2">
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="rounded-lg"
                >
                  <ImagePlus className="h-4 w-4 mr-2" />
                  Photo
                </Button>
              </label>
              
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="rounded-lg"
                disabled
              >
                <Smile className="h-4 w-4 mr-2" />
                Emoji
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Select value={visibility} onValueChange={(v) => setVisibility(v as typeof visibility)}>
                <SelectTrigger className="w-[120px] rounded-lg">
                  <SelectValue>
                    <div className="flex items-center gap-1">
                      <VisibilityIcon className="h-3 w-3" />
                      <span className="capitalize">{visibility}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      Public
                    </div>
                  </SelectItem>
                  <SelectItem value="friends">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Amis seulement
                    </div>
                  </SelectItem>
                  <SelectItem value="private">
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Privé
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>

              <Button
                type="submit"
                disabled={isSubmitting || (!content.trim() && images.length === 0)}
                className="rounded-xl"
              >
                {isSubmitting ? "Publication..." : "Publier"}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}


