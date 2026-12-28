"use client";

import { useRef, useState } from "react";
import { projects, type Photo } from "../data/projects";
import { useLanguage } from "../i18n/LanguageContext";
import list from "../styles/project-list.module.css";
import modal from "../styles/project-modal.module.css";
import PhotoSlider from "./PhotoSlider";
import PhotoTable from "./PhotoTable";

const backdrops = [
  "sewing-pattern.jpg",
  "fabric-scrap.png",
  "lace.png",
  "linen.jpg",
];
const fasteners = ["paper-clip.png", "pin.png", "button.png"];

export default function ProjectList() {
  const { t, localize } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = projects[selectedIndex];
  const title = localize(selected.title);

  const slides = selected.photos.map((photo: Photo) =>
    typeof photo === "string"
      ? { src: photo, caption: "" }
      : { src: photo.src, caption: localize(photo.caption) },
  );

  const openProject = (index: number) => {
    setSelectedIndex(index);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  };

  return (
    <>
      <ol className={list.list}>
        {projects.map((project, index) => (
          <li key={project.id} className={list.item}>
            <button
              className={list.media}
              onClick={() => openProject(index)}
              aria-label={t.project.open(localize(project.title))}
            >
              <img
                className={list.backdrop}
                src={`/cutouts/${backdrops[index % 4]}`}
                alt=""
              />
              <span className={list.photo}>
                <img src={project.cover} alt="" />
              </span>
              <img
                className={`${list.fastener} ${list[`variant${index % 3}`]}`}
                src={`/cutouts/${fasteners[index % 3]}`}
                alt=""
              />
            </button>
            <div className={list.card}>
              <p>{localize(project.category)}</p>
              <h3>{localize(project.title)}</h3>
              <p className={list.summary}>{localize(project.summary)}</p>
              <dl>
                <dt>{t.project.inspiration}</dt>
                <dd>{localize(project.inspiration)}</dd>
                {project.materials && (
                  <>
                    <dt>{t.project.materials}</dt>
                    <dd>{localize(project.materials)}</dd>
                  </>
                )}
              </dl>
              <button onClick={() => openProject(index)}>
                {t.project.view}
              </button>
            </div>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialog}
        className={`${modal.modal} ${modal.projectModal}`}
        aria-label={title}
      >
        <form method="dialog">
          <button>{t.project.close}</button>
        </form>
        <div className={modal.header}>
          <div>
            <h2 className={modal.title}>{title}</h2>
            <div className={modal.story}>
              {selected.description.map((paragraph) => (
                <p key={paragraph.pt}>{localize(paragraph)}</p>
              ))}
              {selected.report?.endsWith(".pdf") ? (
                <a href={selected.report} download>
                  {t.project.downloadReport}
                </a>
              ) : (
                selected.report && (
                  <a href={selected.report} target="_blank" rel="noreferrer">
                    {t.project.readReport}
                  </a>
                )
              )}
            </div>
          </div>
          <PhotoSlider
            key={`slider-${selected.id}`}
            name={title}
            slides={slides}
          />
        </div>
        <div className={modal.tableArea}>
          <p>
            <em>{t.project.tableHint}</em>
          </p>
          <PhotoTable
            key={selected.id}
            name={title}
            photos={slides.map((slide) => slide.src)}
          />
        </div>
      </dialog>
    </>
  );
}
