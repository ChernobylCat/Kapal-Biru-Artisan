import { Flex, MediaQuery, Text } from "@mantine/core";

const Footer = () => {
  return (
    <div>
      <MediaQuery
        smallerThan={"xs"}
        styles={{ backgroundColor: "blue", display: "none" }}
      >
        <Flex
          justify={"space-between"}
          align={"center"}
          h={50}
        >
          <Text fz="sm">© {new Date().getFullYear()} All rights reserved</Text>
          <Text fz="sm">
            Made with love from Jakarta, Indonesia <span className="flag flag-country-id"></span>
          </Text>
        </Flex>
      </MediaQuery>

      <MediaQuery
        largerThan={"xs"}
        styles={{ backgroundColor: "red", display: "none" }}
      >
        <Flex
          justify={"space-between"}
          direction={"column"}
          align={"center"}
          className="mt-4"
        >
          <Text fz="sm">© {new Date().getFullYear()} All rights reserved</Text>
          <Text fz="sm">
            Made with love from Jakarta, Indonesia <span className="flag flag-country-id"></span>
          </Text>
        </Flex>
      </MediaQuery>
    </div>
  );
};

export default Footer;
