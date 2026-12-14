import { CONTACT } from "@/content/site";
import { lowerFirst } from "@/util/recruitingCycle";

export type WithdrawMessageStatus = "withdrawn" | "decided" | "invalid" | "error";

const intake = (cycleName: string | null) => (cycleName ? `the ${lowerFirst(cycleName)}` : "this intake");

/** Result and error states of the withdraw page. */
export const WithdrawMessage = ({
  status,
  cycleName,
}: {
  status: WithdrawMessageStatus;
  cycleName: string | null;
}) => {
  const mail = (
    <a className="underline underline-offset-2" href={`mailto:${CONTACT.recruiting}`}>
      {CONTACT.recruiting}
    </a>
  );
  const content = {
    withdrawn: {
      title: "Your application has been withdrawn",
      body: (
        <>
          Your application for {intake(cycleName)} is withdrawn.{" "}
          {process.env.NEXT_PUBLIC_RECRUITING_PREVIEW === "true"
            ? "This preview does not send email. The live platform may send a confirmation later."
            : "You will get a short confirmation email."}{" "}
          Thank you for your interest in the club.
        </>
      ),
    },
    decided: {
      title: "This application can no longer be withdrawn online",
      body: <>A decision on your application for {intake(cycleName)} has already been made. If you have questions, write to {mail}.</>,
    },
    invalid: {
      title: "This link is not valid",
      body: <>The withdraw link is incomplete or no longer valid. Please open the link from your confirmation email again, or write to {mail}.</>,
    },
    error: {
      title: "Something went wrong",
      body: <>We could not reach our application system. Please try again in a few minutes or write to {mail}.</>,
    },
  }[status];

  return (
    <div className="flex flex-col items-center gap-4 text-center" data-withdraw-status={status}>
      <h2 className="font-heading text-2xl font-bold lg:text-3xl">{content.title}</h2>
      <p className="max-w-xl font-body text-white/90">{content.body}</p>
    </div>
  );
};
