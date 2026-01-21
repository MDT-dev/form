import {
  Body,
  Button,
  Container,
  Column,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
  Tailwind,
} from "@react-email/components";
import * as React from "react";

interface VercelInviteUserEmailProps {
  username?: string;
  userImage?: string;
  invitedByUsername?: string;
  invitedByEmail?: string;
  teamName?: string;
  teamImage?: string;
  inviteLink?: string;
  inviteFromIp?: string;
  inviteFromLocation?: string;
  codeOTP?: string;
}

const baseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "";

export const VercelInviteUserEmail = ({
  username,
  userImage,
  invitedByUsername,
  inviteLink,
  inviteFromIp,
  inviteFromLocation,
  codeOTP,
}: VercelInviteUserEmailProps) => {
  const previewText = `Venha fazer parte da equipe de ${invitedByUsername} na Vercel!`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans px-2">
          <Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] max-w-[465px]">
            <Section className="mt-[32px]">
              <Img
                src={
                  "https://cursus-ten.vercel.app/_next/static/media/Logo-cursus.3a97b3ab.svg"
                }
                width="40"
                height="37"
                alt="Cursus Logo"
                className="my-0 mx-auto"
              />
            </Section>
            <Heading className="text-black text-[24px] font-normal text-center p-0 my-[30px] mx-0">
              Estamos muito felizes em ter você conosco,{" "}
              <strong>{username}</strong>!
            </Heading>
            <Text className="text-black text-[14px] leading-[24px]">
              Olá <strong>{username}</strong>, está quase na hora de fazer parte
              da nossa incrível família. Mal podemos esperar para começar essa
              jornada com você!
            </Text>
            <Img
              src="https://cdn-icons-png.flaticon.com/512/60/60525.png"
              width="20"
              height="20"
              alt="Copiar OTP"
              className="my-0 mx-auto"
            />
            <Section>
              <Row>
                <Column align="center">
                  <Text className="m-3 p-2 text-3xl rounded bg-fuchsia-900 w-40 h-8 text-center text-white font-bold letter-spacing-4">
                    {codeOTP}
                  </Text>
                </Column>
              </Row>
            </Section>

            <Hr className="border border-solid border-[#eaeaea] my-[26px] mx-0 w-full" />
            <Text className="text-[#666666] text-[12px] leading-[24px]">
              Este convite foi enviado para{" "}
              <span className="text-black">{username}</span>
              <span className="text-black">{inviteFromLocation}</span>. Se você
              não estava esperando este convite, pode ignorar este e-mail. Se
              estiver preocupado com a segurança da sua conta, por favor,
              responda a este e-mail para entrar em contato conosco.
            </Text>
            <Section className="text-center">
              <table className="w-full">
                <tr className="w-full">
                  <td align="center">
                    <Img
                      alt="React Email logo"
                      height="42"
                      src="https://cursus-ten.vercel.app/_next/static/media/Logo-cursus.3a97b3ab.svg"
                    />
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    <Row className="table-cell h-[44px] w-[56px] align-bottom">
                      <Column className="pr-[8px]">
                        <Link href="https://web.facebook.com/profile.php?id=61559133487106">
                          <Img
                            width="28"
                            height="28"
                            src="https://cdn-icons-png.flaticon.com/512/174/174848.png"
                            alt="Facebook"
                          />
                        </Link>
                      </Column>
                      <Column className="pr-[8px]">
                        <Link href="https://www.linkedin.com/company/cursus-ao/">
                          <Img
                            width="28"
                            height="28"
                            src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                            alt="LinkedIn"
                          />
                        </Link>
                      </Column>
                      <Column className="pr-[8px]">
                        <Link href="https://www.instagram.com/cursus.ao/?igsh=aDI5bzU0ajM0emlj">
                          <Img
                            width="28"
                            height="28"
                            src="https://cdn-icons-png.flaticon.com/512/174/174855.png"
                            alt="Instagram"
                          />
                        </Link>
                      </Column>
                      <Column></Column>
                    </Row>
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    <Text className="my-[8px] text-[16px] leading-[24px] text-gray-500">
                      <Img
                        src="http://cursus-ten.vercel.app/_next/static/media/Vers%C3%A3o%20Final.36070949.svg"
                        alt=""
                      />
                      © 2024 SAGA Unlimited Company - Todos os direitos
                      reservados.
                    </Text>
                    <Text className="mt-[4px] text-[16px] leading-[24px] text-gray-500">
                      <Link href="emailto:apoio@cursus.ao">apoio@cursus.ao</Link>{" "}
                    </Text>
                  </td>
                </tr>
              </table>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

VercelInviteUserEmail.PreviewProps = {
  username: "alanturing",
  userImage: `${baseUrl}/static/vercel-user.png`,
  invitedByUsername: "Alan",
  invitedByEmail: "alan.turing@example.com",
  teamName: "Enigma",
  teamImage: `${baseUrl}/static/vercel-team.png`,
  inviteLink: "https://vercel.com/teams/invite/foo",
  inviteFromIp: "204.13.186.218",
  inviteFromLocation: "São Paulo, Brazil",
  codeOTP: "123456",
} as VercelInviteUserEmailProps;

export default VercelInviteUserEmail;
