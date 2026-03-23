export const validateMemberInput = (member: any): void => {
  const { name, email } = member;
  if (!name || name.trim() === "") {
    throw new Error("Name is required");
  }
  if (!email || email.trim() === "") {
    throw new Error("Email is required");
  }
  if (!email.includes("@")) {
    throw new Error("Invalid email format");
  }
};
