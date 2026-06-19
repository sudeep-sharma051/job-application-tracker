import { Request, Response } from "express";
import prisma from "../prisma";

export const getApplications = async (req: Request, res: Response) => {
  try {
    const { status, search } = req.query;

    const applications = await prisma.application.findMany({
      where: {
        ...(status && {
          status: status as any,
        }),

        ...(search && {
          OR: [
            {
              companyName: {
                contains: search as string,
                mode: "insensitive",
              },
            },
            {
              jobTitle: {
                contains: search as string,
                mode: "insensitive",
              },
            },
          ],
        }),
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch applications",
    });
  }
};

export const createApplication = async (req: Request, res: Response) => {
  try {
    const { companyName, jobTitle, jobType, status, appliedDate, notes } =
      req.body;

    const application = await prisma.application.create({
      data: {
        companyName,
        jobTitle,
        jobType,
        status,
        appliedDate: new Date(appliedDate),
        notes,
      },
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create application",
    });
  }
};

export const getApplicationById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const application = await prisma.application.findUnique({
      where: {
        id: id,
      },
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch application",
    });
  }
};

export const updateApplication = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const { companyName, jobTitle, jobType, status, appliedDate, notes } =
      req.body;

    const application = await prisma.application.update({
      where: {
        id,
      },

      data: {
        companyName,

        jobTitle,

        jobType,

        status,

        appliedDate: appliedDate ? new Date(appliedDate) : undefined,

        notes,
      },
    });

    res.json(application);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to update application",
    });
  }
};

export const deleteApplication = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    await prisma.application.delete({
      where: {
        id,
      },
    });

    res.json({
      message: "Application deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete application",
    });
  }
};
