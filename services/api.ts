const BASE_URL = "http://172.20.10.5:8081/api";

export const loginUser = async (user: {
  username: string;
  password: string;
  role: string;
}) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
};

export const getTutorials = async () => {
  const response = await fetch(`${BASE_URL}/tutorials`);

  if (!response.ok) {
    throw new Error("Failed to fetch tutorials");
  }

  return response.json();
};

export const createTutorial = async (tutorial: {
  name: string;
  price: number;
  status: string;
  description: string;
  image: string;
}) => {
  const response = await fetch(`${BASE_URL}/tutorials`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(tutorial),
  });

  if (!response.ok) {
    throw new Error("Failed to create tutorial");
  }

  return response.json();
};

export const updateTutorial = async (
  id: number,
  tutorial: {
    name: string;
    price: number;
    status: string;
    description: string;
    image: string;
  }
) => {
  const response = await fetch(`${BASE_URL}/tutorials/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(tutorial),
  });

  if (!response.ok) {
    throw new Error("Failed to update tutorial");
  }

  return response.json();
};

export const deleteTutorial = async (id: number) => {
  const response = await fetch(`${BASE_URL}/tutorials/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete tutorial");
  }

  return true;
};

export const uploadImage = async (imageUri: string, title: string) => {
  const formData = new FormData();

  formData.append("file", {
    uri: imageUri,
    name: `${title}.jpg`,
    type: "image/jpeg",
  } as any);

  formData.append("title", title);

  const response = await fetch(`${BASE_URL}/images/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload image");
  }

  return response.json();
};