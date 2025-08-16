import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Plus, Building, User, Globe } from "lucide-react";
import { subjects, areas, coachingTypes } from "@/data/coachingData";

const AddCoaching = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    selectedSubjects: [] as string[],
    feeMin: "",
    feeMax: "",
    area: "",
    contact: "",
    website: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.type || !formData.contact || formData.selectedSubjects.length === 0) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // Here you would normally send to backend/database
    toast({
      title: "Success!",
      description: "Your coaching information has been submitted for review.",
    });

    // Reset form
    setFormData({
      name: "",
      type: "",
      selectedSubjects: [],
      feeMin: "",
      feeMax: "",
      area: "",
      contact: "",
      website: "",
      description: "",
    });
  };

  const handleSubjectChange = (subject: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      selectedSubjects: checked 
        ? [...prev.selectedSubjects, subject]
        : prev.selectedSubjects.filter(s => s !== subject)
    }));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Academy":
        return <Building className="h-5 w-5" />;
      case "Online":
        return <Globe className="h-5 w-5" />;
      default:
        return <User className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <header className="bg-gradient-to-r from-education-green to-education-blue text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <Plus className="h-8 w-8" />
            <h1 className="text-3xl font-bold">Add Your Coaching</h1>
          </div>
          <p className="text-white/90">Join our platform and help students find quality A-Level education</p>
        </div>
      </header>

      {/* Form Section */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-8 md:grid-cols-2">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Coaching Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter coaching name"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="type">Coaching Type *</Label>
                    <Select onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select coaching type" />
                      </SelectTrigger>
                      <SelectContent>
                        {coachingTypes.map(type => (
                          <SelectItem key={type} value={type}>
                            <div className="flex items-center gap-2">
                              {getTypeIcon(type)}
                              {type}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="area">Area *</Label>
                    <Select onValueChange={(value) => setFormData(prev => ({ ...prev, area: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select area" />
                      </SelectTrigger>
                      <SelectContent>
                        {areas.map(area => (
                          <SelectItem key={area} value={area}>{area}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="feeMin">Min Fee (PKR/month)</Label>
                      <Input
                        id="feeMin"
                        type="number"
                        value={formData.feeMin}
                        onChange={(e) => setFormData(prev => ({ ...prev, feeMin: e.target.value }))}
                        placeholder="5000"
                      />
                    </div>
                    <div>
                      <Label htmlFor="feeMax">Max Fee (PKR/month)</Label>
                      <Input
                        id="feeMax"
                        type="number"
                        value={formData.feeMax}
                        onChange={(e) => setFormData(prev => ({ ...prev, feeMax: e.target.value }))}
                        placeholder="20000"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact & Additional Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="contact">Contact Number *</Label>
                    <Input
                      id="contact"
                      value={formData.contact}
                      onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))}
                      placeholder="+92-XXX-XXXXXXX"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="website">Website (Optional)</Label>
                    <Input
                      id="website"
                      value={formData.website}
                      onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                      placeholder="www.yourcoaching.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe your coaching methodology, experience, and what makes you unique..."
                      rows={5}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Subjects Section */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Subjects Offered *</CardTitle>
                <p className="text-sm text-muted-foreground">Select all subjects you offer</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {subjects.map(subject => (
                    <div key={subject} className="flex items-center space-x-2">
                      <Checkbox
                        id={subject}
                        checked={formData.selectedSubjects.includes(subject)}
                        onCheckedChange={(checked) => handleSubjectChange(subject, checked as boolean)}
                      />
                      <Label htmlFor={subject} className="text-sm font-medium">
                        {subject}
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="mt-8 text-center">
              <Button 
                type="submit" 
                size="lg" 
                className="bg-education-green hover:bg-education-green/90 px-8"
              >
                Submit for Review
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                Your submission will be reviewed within 24-48 hours
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default AddCoaching;