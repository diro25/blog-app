import { useState } from "react";
import { useNavigate } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

const TITLE_MAX = 100;
const BODY_MAX = 1000;
const EMPTY_FORM = { title: "", author: "", tags: "", body: "" };
const FIELD_ORDER = ["title", "author", "tags", "body"];

const parseTags = (text) => {
  const list = text
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);
  return [...new Set(list)];
};

const validate = (values) => {
  const errors = {};
  const title = values.title.trim();
  const author = values.author.trim();
  const body = values.body.trim();
  const tags = parseTags(values.tags);

  if (title === "") {
    errors.title = "Title is required.";
  } else if (title.length < 5) {
    errors.title = "Title must be at least 5 characters.";
  } else if (title.length > TITLE_MAX) {
    errors.title = `Title must be ${TITLE_MAX} characters or fewer.`;
  }

  if (author === "") {
    errors.author = "Author name is required.";
  } else if (author.length < 2) {
    errors.author = "Author name must be at least 2 characters.";
  } else if (author.length > 40) {
    errors.author = "Author name must be 40 characters or fewer.";
  }

  if (tags.length > 5) {
    errors.tags = "Use at most 5 tags.";
  } else if (tags.some((tag) => tag.length > 20)) {
    errors.tags = "Each tag must be 20 characters or fewer.";
  }

  if (body === "") {
    errors.body = "Content is required.";
  } else if (body.length < 20) {
    errors.body = `Content must be at least 20 characters (now ${body.length}).`;
  } else if (body.length > BODY_MAX) {
    errors.body = `Content must be ${BODY_MAX} characters or fewer.`;
  }

  return errors;
};

function FieldError({ name, message }) {
  if (!message) return null;

  return (
    <p id={`${name}-error`} className="field-error" role="alert">
      {message}
    </p>
  );
}

function NewPost({ onAdd }) {
  usePageTitle("New post");
  const navigate = useNavigate();

  const [values, setValues] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(values);
  const showError = (name) => (touched[name] || submitted) && errors[name];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleReset = () => {
    setValues(EMPTY_FORM);
    setTouched({});
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    const firstInvalid = FIELD_ORDER.find((name) => errors[name]);
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid]?.focus();
      return;
    }

    onAdd({
      id: Date.now(),
      title: values.title.trim(),
      author: values.author.trim(),
      tags: parseTags(values.tags),
      body: values.body.trim(),
    });
    navigate("/", { state: { published: true } });
  };

  const inputProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": Boolean(showError(name)),
    "aria-describedby": showError(name) ? `${name}-error` : undefined,
  });

  return (
    <>
      <h1>Write a new post</h1>

      <form className="post-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input type="text" {...inputProps("title")} />
          <div className="field-footer">
            <FieldError name="title" message={showError("title")} />
            <span className="char-count">
              {values.title.length}/{TITLE_MAX}
            </span>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="author">Author</label>
          <input type="text" autoComplete="name" {...inputProps("author")} />
          <div className="field-footer">
            <FieldError name="author" message={showError("author")} />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="tags">Tags (optional)</label>
          <input
            type="text"
            {...inputProps("tags")}
            aria-describedby={showError("tags") ? "tags-error tags-hint" : "tags-hint"}
          />
          <p id="tags-hint" className="field-hint">
            Separate tags with commas, for example: react, routing
          </p>
          <div className="field-footer">
            <FieldError name="tags" message={showError("tags")} />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="body">Content</label>
          <textarea rows="8" {...inputProps("body")} />
          <div className="field-footer">
            <FieldError name="body" message={showError("body")} />
            <span className="char-count">
              {values.body.length}/{BODY_MAX}
            </span>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit">Publish post</button>
          <button type="button" className="secondary" onClick={handleReset}>
            Clear form
          </button>
        </div>
      </form>
    </>
  );
}

export default NewPost;