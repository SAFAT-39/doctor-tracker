// The API stores and filters dates in UTC, so they are shown in UTC too.
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

export const formatDate = (value: string) => dateFormat.format(new Date(value));
