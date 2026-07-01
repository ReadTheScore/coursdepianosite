import { useState } from "react";
import { useAdminListCourses, useAdminUpdateCourse, getAdminListCoursesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminCourse } from "@workspace/api-client-react";

export default function Cours() {
  const { data: courses, isLoading } = useAdminListCourses();
  const [editingCourse, setEditingCourse] = useState<AdminCourse | null>(null);

  if (isLoading) {
    return <div className="p-8 font-sans text-text-dark">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-text-dark">Cours</h2>
      </div>

      <div className="bg-white border border-line/20 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-ink text-ivory">
              <tr>
                <th className="px-6 py-4 font-medium">Cours</th>
                <th className="px-6 py-4 font-medium">Description</th>
                <th className="px-6 py-4 font-medium">Format</th>
                <th className="px-6 py-4 font-medium">Niveaux</th>
                <th className="px-6 py-4 font-medium">Statut</th>
                <th className="px-6 py-4 font-medium">Places</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/10">
              {courses?.map((course) => (
                <tr key={course.id} className="hover:bg-ivory/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-text-dark">{course.title}</td>
                  <td className="px-6 py-4 text-text-dark/70 max-w-xs truncate" title={course.description}>
                    {course.description}
                  </td>
                  <td className="px-6 py-4 text-text-dark">{course.format}</td>
                  <td className="px-6 py-4 text-text-dark">{course.levels}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2 py-1 text-xs font-mono rounded ${
                      course.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}>
                      {course.isActive ? "ACTIF" : "INACTIF"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2 py-1 text-xs font-mono rounded ${
                      course.isFull ? "bg-burgundy/20 text-burgundy" : "bg-brass/20 text-brass-dark"
                    }`}>
                      {course.isFull ? "COMPLET" : "DISPONIBLE"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setEditingCourse(course)}
                      className="text-brass-dark hover:text-brass font-medium transition-colors"
                      data-testid={`edit-course-${course.id}`}
                    >
                      Modifier
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingCourse && (
        <EditCourseModal 
          course={editingCourse} 
          onClose={() => setEditingCourse(null)} 
        />
      )}
    </div>
  );
}

function EditCourseModal({ course, onClose }: { course: AdminCourse, onClose: () => void }) {
  const queryClient = useQueryClient();
  const updateMutation = useAdminUpdateCourse();
  
  const [formData, setFormData] = useState({
    title: course.title,
    description: course.description,
    longDescription: course.longDescription || "",
    ageGroup: course.ageGroup,
    format: course.format,
    levels: course.levels,
    duration: course.duration,
    isActive: course.isActive,
    isFull: course.isFull,
    imageGlyph: course.imageGlyph || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(
      { id: course.id, data: formData },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getAdminListCoursesQueryKey() });
          onClose();
        }
      }
    );
  };

  return (
    <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-line/10 flex justify-between items-center">
          <h3 className="text-xl font-serif text-text-dark">Modifier: {course.title}</h3>
          <button onClick={onClose} className="text-text-dark/50 hover:text-text-dark">Fermer</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Titre</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Glyphe (Image)</label>
              <input
                type="text"
                value={formData.imageGlyph}
                onChange={(e) => setFormData({ ...formData, imageGlyph: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-sans text-text-dark font-medium">Description Courte</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              rows={2}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-sans text-text-dark font-medium">Description Longue</label>
            <textarea
              value={formData.longDescription}
              onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
              className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Groupe d'âge</label>
              <input
                type="text"
                value={formData.ageGroup}
                onChange={(e) => setFormData({ ...formData, ageGroup: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Format</label>
              <input
                type="text"
                value={formData.format}
                onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Niveaux</label>
              <input
                type="text"
                value={formData.levels}
                onChange={(e) => setFormData({ ...formData, levels: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-sans text-text-dark font-medium">Durée</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full bg-ivory-2 border border-line/20 rounded px-3 py-2 text-text-dark font-sans"
                required
              />
            </div>
          </div>

          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="rounded border-line/20 text-brass focus:ring-brass"
              />
              <span className="text-sm font-sans text-text-dark">Cours Actif</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFull}
                onChange={(e) => setFormData({ ...formData, isFull: e.target.checked })}
                className="rounded border-line/20 text-brass focus:ring-brass"
              />
              <span className="text-sm font-sans text-text-dark">Complet</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-line/10">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 font-sans text-sm text-text-dark hover:bg-line/5 rounded transition-colors"
            >
              Annuler
            </button>
            <button 
              type="submit"
              disabled={updateMutation.isPending}
              className="btn-primary text-sm"
              data-testid="save-course"
            >
              {updateMutation.isPending ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
