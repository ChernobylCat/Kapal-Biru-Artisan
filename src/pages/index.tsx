import Footer from "@/components/Footer";
import { Avatar, Box, Button, Card, Flex } from "@mantine/core";
import { IconBrandLinkedin } from "@tabler/icons-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className={`flex min-h-screen items-center justify-center p-7 w-full`}>
      <div className="proxima-font flex flex-col text-center w-full items-center">
        <Box className="min-[390px]:w-full min-[768px]:w-3/4 min-[1280px]:w-2/4 min-[1920px]:w-1/3">
          <Card
            className="text-gray-600"
            shadow="sm"
          >
            <Flex
              justify={"space-between"}
              align={"center"}
            >
              <Box>
                <Flex
                  gap={12}
                  align={"center"}
                >
                  <Avatar
                    radius={"xl"}
                    color="blue"
                  >
                    <Image
                      src={"assets/img/logo/Croissant.svg"}
                      alt="croissant"
                      width={24}
                      height={24}
                    />
                  </Avatar>
                  <p className="font-semibold">Project Artisan</p>
                </Flex>
              </Box>
              <Box>
                <Flex
                  align={"center"}
                  gap={12}
                >
                  <Button
                    onClick={() => location.assign("https://www.linkedin.com/company/project-artisan-64")}
                    size="xs"
                    variant="default"
                  >
                    The Creators
                  </Button>
                  <IconBrandLinkedin />
                </Flex>
              </Box>
            </Flex>
          </Card>
          <Footer />
        </Box>
      </div>
    </main>
  );
}
