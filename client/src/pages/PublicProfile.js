import React, { useEffect, useState } from "react";
import { Box, Heading, Text, Image } from "@chakra-ui/react";
import API from "../api/axios";
import { useParams } from "react-router-dom";

export default function PublicProfile() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get(`/api/portfolio/user/${username}`)
      .then((res) => {
        setUser(res.data.user);
        setItems(res.data.items);
      })
      .catch((err) => console.error(err));
  }, [username]);

  if (!user) return <Box p={8}>Loading...</Box>;

  return (
    <Box maxW="900px" mx="auto" py={8}>
      <Image
        src={user.pic}
        boxSize="120px"
        borderRadius="full"
        alt={user.name}
      />
      <Heading mt={4}>{user.name}</Heading>
      <Text mt={2}>{user.bio}</Text>
      <Heading size="md" mt={6}>
        Projects
      </Heading>
      {items.map((it) => (
        <Box
          key={it._id}
          p={4}
          mt={3}
          border="1px solid #eee"
          borderRadius="md"
        >
          <Heading size="sm">{it.title}</Heading>
          <Text mt={2}>{it.description}</Text>
        </Box>
      ))}

      <Box mt={6}>
        {user.academicAchievements && (
          <>
            <Heading size="sm">Academic Achievements & Awards</Heading>
            <Text>{user.academicAchievements}</Text>
          </>
        )}
        {user.technicalSkills && (
          <>
            <Heading size="sm">Technical Skills</Heading>
            <Text>{user.technicalSkills}</Text>
          </>
        )}
        {user.positionsOfResponsibility && (
          <>
            <Heading size="sm">Positions of Responsibility</Heading>
            <Text>{user.positionsOfResponsibility}</Text>
          </>
        )}
        {user.extraCurricular && (
          <>
            <Heading size="sm">
              Extra-Curricular Activities & Achievements
            </Heading>
            <Text>{user.extraCurricular}</Text>
          </>
        )}
        {user.otherInformation && (
          <>
            <Heading size="sm">Other Information</Heading>
            <Text>{user.otherInformation}</Text>
          </>
        )}
        {user.socialLinks &&
          Array.isArray(user.socialLinks) &&
          user.socialLinks.length > 0 && (
            <Box mt={4}>
              <Heading size="sm">Social Links</Heading>
              <Box mt={1}>
                {user.socialLinks.map((link, index) => (
                  <React.Fragment key={index}>
                    <a href={link.url} target="_blank" rel="noreferrer">
                      {link.platform}
                    </a>
                    {index < user.socialLinks.length - 1 && " | "}
                  </React.Fragment>
                ))}
              </Box>
            </Box>
          )}
      </Box>
    </Box>
  );
}
