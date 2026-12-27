import {
  BriefcaseBusiness,
  ImagePlus,
  Plus,
  Trash2,
  Layers3,
} from "lucide-react";

import SectionHeader from "../common/SectionHeader";
import ImageUpload from "../common/ImageUpload";
import Button from "../common/Button";
import { MAX_GALLERY_IMAGES } from "../../utils/constants";

function ServicesPortfolio({ formData, onChange, errors = {} }) {
  const galleryImages = formData.galleryImages || [];
  const services = formData.services || [];
  const projects = formData.projects || [];

  const updateField = (name, value) => {
    onChange({
      target: {
        name,
        value,
      },
    });
  };

  // Gallery image management
  const handleGalleryChange = (index, file) => {
    const updatedImages = [...galleryImages];

    if (file) {
      updatedImages[index] = file;
    } else {
      updatedImages.splice(index, 1);
    }

    updateField("galleryImages", updatedImages);
  };

  const addGalleryImage = () => {
    if (galleryImages.length >= MAX_GALLERY_IMAGES) return;

    updateField("galleryImages", [...galleryImages, null]);
  };

  // Service management
  const addService = () => {
    updateField("services", [
      ...services,
      {
        id: crypto.randomUUID(),
        title: "",
        description: "",
        imageUrl: "",
      },
    ]);
  };

  const updateService = (id, field, value) => {
    updateField(
      "services",
      services.map((service) =>
        service.id === id
          ? { ...service, [field]: value }
          : service
      )
    );
  };

  const removeService = (id) => {
    updateField(
      "services",
      services.filter((service) => service.id !== id)
    );
  };

  // Portfolio project management
  const addProject = () => {
    updateField("projects", [
      ...projects,
      {
        id: crypto.randomUUID(),
        title: "",
        description: "",
      },
    ]);
  };

  const updateProject = (id, field, value) => {
    updateField(
      "projects",
      projects.map((project) =>
        project.id === id
          ? { ...project, [field]: value }
          : project
      )
    );
  };

  const removeProject = (id) => {
    updateField(
      "projects",
      projects.filter((project) => project.id !== id)
    );
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="SECTION 03"
        title="Gallery, Services & Portfolio"
        description="Showcase your business through images, services and completed projects."
        icon={Layers3}
      />

      {/* Gallery */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#14243A]">
              Business Gallery
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Upload images that represent your business.
            </p>
          </div>

          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
            {galleryImages.length}/{MAX_GALLERY_IMAGES} images
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {galleryImages.map((image, index) => (
            <div
              key={image?.id || `gallery-${index}`}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <ImageUpload
                label={`Gallery Image ${index + 1}`}
                value={image}
                onChange={(file) =>
                  handleGalleryChange(index, file)
                }
                error={errors.galleryImages?.[index]}
                helperText="PNG, JPG or WebP. Maximum 5 MB."
              />
            </div>
          ))}
        </div>

        <div className="mt-4">
          <Button
            type="button"
            variant="outline"
            onClick={addGalleryImage}
            disabled={galleryImages.length >= MAX_GALLERY_IMAGES}
          >
            <ImagePlus size={17} />
            <span className="ml-2">Add Gallery Image</span>
          </Button>
        </div>

        {errors.galleryImages && typeof errors.galleryImages === "string" && (
          <p className="mt-2 text-xs text-red-500">
            {errors.galleryImages}
          </p>
        )}
      </section>

      <div className="border-t border-slate-200" />

      {/* Services */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#14243A]">
              Business Services
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Add the services your business provides.
            </p>
          </div>

          <Button type="button" onClick={addService}>
            <Plus size={16} />
            <span className="ml-2">Add Service</span>
          </Button>
        </div>

        {services.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
            <BriefcaseBusiness
              size={25}
              className="mx-auto mb-2 text-slate-400"
            />

            <p className="text-sm font-medium text-slate-600">
              No services added yet.
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Click Add Service to create your first service.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#14243A]">
                    Service {index + 1}
                  </h4>

                  <button
                    type="button"
                    onClick={() => removeService(service.id)}
                    aria-label={`Remove service ${index + 1}`}
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Service Title
                    </label>

                    <input
                      type="text"
                      value={service.title}
                      onChange={(event) =>
                        updateService(
                          service.id,
                          "title",
                          event.target.value
                        )
                      }
                      placeholder="Example: Web Development"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Service Description
                    </label>

                    <textarea
                      rows={3}
                      value={service.description}
                      onChange={(event) =>
                        updateService(
                          service.id,
                          "description",
                          event.target.value
                        )
                      }
                      placeholder="Briefly explain what this service includes..."
                      className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="border-t border-slate-200" />

      {/* Portfolio */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#14243A]">
              Portfolio Projects
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Highlight important projects completed by your business.
            </p>
          </div>

          <Button type="button" onClick={addProject}>
            <Plus size={16} />
            <span className="ml-2">Add Project</span>
          </Button>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
            <Layers3
              size={25}
              className="mx-auto mb-2 text-slate-400"
            />

            <p className="text-sm font-medium text-slate-600">
              No portfolio projects added yet.
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Add projects to showcase your experience.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#14243A]">
                    Project {index + 1}
                  </h4>

                  <button
                    type="button"
                    onClick={() => removeProject(project.id)}
                    aria-label={`Remove project ${index + 1}`}
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="space-y-4">
                  <ImageUpload
                    label={`Project ${index + 1} Image`}
                    value={project.imageUrl || ""}
                    onChange={(file) =>
                      updateProject(project.id, "imageUrl", file)
                    }
                    helperText="Upload an image for this project. PNG, JPG or WebP, maximum 5 MB."
                  />

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Project Title
                    </label>

                    <input
                      type="text"
                      value={project.title}
                      onChange={(event) =>
                        updateProject(
                          project.id,
                          "title",
                          event.target.value
                        )
                      }
                      placeholder="Example: Corporate Website Development"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Project Description
                    </label>

                    <textarea
                      rows={3}
                      value={project.description}
                      onChange={(event) =>
                        updateProject(
                          project.id,
                          "description",
                          event.target.value
                        )
                      }
                      placeholder="Describe the project, its purpose and outcome..."
                      className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ServicesPortfolio;
